// Encrypted, consistent SQLite snapshots. Public-key wrapping keeps the backup
// decryption key off the running host; only the public key is mounted here.
import {
  constants,
  createCipheriv,
  createDecipheriv,
  createHash,
  createPrivateKey,
  createPublicKey,
  privateDecrypt,
  publicEncrypt,
  randomBytes,
} from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import {
  access,
  appendFile,
  chmod,
  lstat,
  link,
  mkdir,
  mkdtemp,
  open,
  readFile,
  readdir,
  rename,
  rm,
  unlink,
} from 'node:fs/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { createGzip, createGunzip } from 'node:zlib';

const MAGIC = Buffer.from('MEDIRBK1', 'ascii');
const PREFIX_LENGTH = MAGIC.length + 4;
const MAX_HEADER_LENGTH = 8192;
const AUTH_TAG_LENGTH = 16;
const BACKUP_FILE_RE = /^medirdv-[0-9]{8}T[0-9]{6}Z-[a-f0-9]{12}\.mrdv$/;
const PARTIAL_FILE_RE = /^\.medirdv-[0-9]{8}T[0-9]{6}Z-[a-f0-9]{12}\.partial$/;

function fail(message) {
  throw new Error(message);
}

function positiveInteger(value, label, fallback) {
  if (value === undefined || value === '') return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 1) fail(`${label} must be a positive integer.`);
  return parsed;
}

function parsePublicKey(pem) {
  const key = createPublicKey(pem);
  const bits = key.asymmetricKeyDetails?.modulusLength;
  if (key.asymmetricKeyType !== 'rsa' || !Number.isSafeInteger(bits) || bits < 3072 || bits > 8192) {
    fail('Backup recipient key must be an RSA public key between 3072 and 8192 bits.');
  }
  const fingerprint = createHash('sha256')
    .update(key.export({ type: 'spki', format: 'der' }))
    .digest('hex');
  return { key, keyId: fingerprint };
}

function parsePrivateKey(pem) {
  const key = createPrivateKey(pem);
  const bits = key.asymmetricKeyDetails?.modulusLength;
  if (key.asymmetricKeyType !== 'rsa' || !Number.isSafeInteger(bits) || bits < 3072 || bits > 8192) {
    fail('Backup private key must be an RSA key between 3072 and 8192 bits.');
  }
  const publicKey = createPublicKey(key);
  const keyId = createHash('sha256')
    .update(publicKey.export({ type: 'spki', format: 'der' }))
    .digest('hex');
  return { key, keyId };
}

async function assertPrivateDirectory(directory) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const info = await lstat(directory);
  if (!info.isDirectory() || info.isSymbolicLink()) fail('Backup destination must be a real directory.');
  if ((info.mode & 0o077) !== 0) fail('Backup destination must not be accessible to group or other users (use mode 0700).');
  await access(directory, 2 | 1);
}

function verifyDatabase(databasePath) {
  const connection = new DatabaseSync(databasePath, { readOnly: true });
  try {
    const row = connection.prepare('PRAGMA integrity_check').get();
    const result = row?.integrity_check ?? Object.values(row || {})[0];
    if (result !== 'ok') fail(`SQLite integrity check failed: ${String(result || 'no result')}`);
  } finally {
    connection.close();
  }
}

function makePrefix(header) {
  const json = Buffer.from(JSON.stringify(header), 'utf8');
  if (json.length > MAX_HEADER_LENGTH) fail('Backup metadata exceeds the format limit.');
  const prefix = Buffer.alloc(PREFIX_LENGTH + json.length);
  MAGIC.copy(prefix, 0);
  prefix.writeUInt32BE(json.length, MAGIC.length);
  json.copy(prefix, PREFIX_LENGTH);
  return prefix;
}

async function readExactly(handle, length, position) {
  const buffer = Buffer.alloc(length);
  let offset = 0;
  while (offset < length) {
    const { bytesRead } = await handle.read(buffer, offset, length - offset, position + offset);
    if (bytesRead === 0) fail('Encrypted backup is truncated.');
    offset += bytesRead;
  }
  return buffer;
}

function parseHeader(buffer) {
  let header;
  try {
    header = JSON.parse(buffer.toString('utf8'));
  } catch {
    fail('Encrypted backup metadata is invalid.');
  }
  if (
    header?.version !== 1 ||
    header?.cipher !== 'aes-256-gcm' ||
    header?.keyWrapping !== 'rsa-oaep-sha256' ||
    header?.compression !== 'gzip' ||
    typeof header?.keyId !== 'string' ||
    !/^[a-f0-9]{64}$/.test(header.keyId) ||
    typeof header?.createdAt !== 'string' ||
    !Number.isFinite(Date.parse(header.createdAt)) ||
    typeof header?.wrappedKey !== 'string' ||
    typeof header?.iv !== 'string'
  ) {
    fail('Encrypted backup metadata contains unsupported or invalid fields.');
  }
  const wrappedKey = Buffer.from(header.wrappedKey, 'base64');
  const iv = Buffer.from(header.iv, 'base64');
  if (wrappedKey.length < 384 || wrappedKey.length > 1024 || iv.length !== 12) {
    fail('Encrypted backup key material is invalid.');
  }
  return { header, wrappedKey, iv };
}

/**
 * Take a SQLite-consistent snapshot with VACUUM INTO, compress it, and encrypt
 * it with AES-256-GCM. A random data key is wrapped to an RSA-OAEP public key.
 */
export async function createEncryptedBackup({
  databasePath = process.env.DATABASE_PATH,
  backupDir = process.env.BACKUP_DIR,
  publicKeyFile = process.env.BACKUP_PUBLIC_KEY_FILE,
  tempDir = process.env.BACKUP_TMP_DIR || os.tmpdir(),
} = {}) {
  if (!databasePath || !path.isAbsolute(databasePath)) fail('DATABASE_PATH must be an absolute path.');
  if (!backupDir || !path.isAbsolute(backupDir)) fail('BACKUP_DIR must be an absolute path.');
  if (!publicKeyFile || !path.isAbsolute(publicKeyFile)) fail('BACKUP_PUBLIC_KEY_FILE must be an absolute path.');

  const sourceInfo = await lstat(databasePath);
  if (!sourceInfo.isFile() || sourceInfo.isSymbolicLink()) fail('SQLite database path must be a regular file.');
  await assertPrivateDirectory(backupDir);

  const { key: recipientKey, keyId } = parsePublicKey(await readFile(publicKeyFile, 'utf8'));
  const dataKey = randomBytes(32);
  const iv = randomBytes(12);
  const wrappedKey = publicEncrypt(
    { key: recipientKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
    dataKey,
  );
  const createdAt = new Date().toISOString();
  const header = {
    version: 1,
    cipher: 'aes-256-gcm',
    keyWrapping: 'rsa-oaep-sha256',
    compression: 'gzip',
    createdAt,
    keyId,
    wrappedKey: wrappedKey.toString('base64'),
    iv: iv.toString('base64'),
  };
  const prefix = makePrefix(header);
  const timestamp = createdAt.replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const fileName = `medirdv-${timestamp}-${randomBytes(6).toString('hex')}.mrdv`;
  const outputPath = path.join(backupDir, fileName);
  const partialPath = path.join(backupDir, `.${fileName.slice(0, -5)}.partial`);
  const scratchDir = await mkdtemp(path.join(tempDir, 'medirdv-backup-'));
  const snapshotPath = path.join(scratchDir, 'snapshot.sqlite');
  const cipher = createCipheriv('aes-256-gcm', dataKey, iv, { authTagLength: AUTH_TAG_LENGTH });
  cipher.setAAD(prefix);
  let source;
  let created = false;

  try {
    await chmod(scratchDir, 0o700);
    source = new DatabaseSync(databasePath, { readOnly: true });
    source.exec('PRAGMA busy_timeout=10000');
    source.prepare('VACUUM INTO ?').run(snapshotPath);
    source.close();
    source = undefined;
    await chmod(snapshotPath, 0o600);
    verifyDatabase(snapshotPath);

    const archive = await open(partialPath, 'wx', 0o600);
    try {
      await archive.write(prefix);
      await archive.sync();
    } finally {
      await archive.close();
    }

    await pipeline(
      createReadStream(snapshotPath),
      createGzip({ level: 6 }),
      cipher,
      createWriteStream(partialPath, { flags: 'a', mode: 0o600 }),
    );
    await appendFile(partialPath, cipher.getAuthTag(), { mode: 0o600 });
    const finished = await open(partialPath, 'r+');
    try {
      await finished.sync();
    } finally {
      await finished.close();
    }
    await chmod(partialPath, 0o600);
    await rename(partialPath, outputPath);
    created = true;
    return { path: outputPath, fileName, createdAt, keyId };
  } finally {
    source?.close();
    await rm(scratchDir, { recursive: true, force: true });
    if (!created) await unlink(partialPath).catch(() => {});
  }
}

/** Decrypt into a new file only; authenticated data is integrity-checked before publication. */
export async function restoreEncryptedBackup({ backupPath, privateKeyFile, outputPath }) {
  for (const [value, label] of [[backupPath, 'Backup path'], [privateKeyFile, 'Private key path'], [outputPath, 'Restore output path']]) {
    if (!value || !path.isAbsolute(value)) fail(`${label} must be an absolute path.`);
  }
  if (path.resolve(backupPath) === path.resolve(outputPath)) fail('Restore output must not overwrite the encrypted backup.');
  const archiveInfo = await lstat(backupPath);
  if (!archiveInfo.isFile() || archiveInfo.isSymbolicLink() || !Number.isSafeInteger(archiveInfo.size)) {
    fail('Encrypted backup must be a regular file.');
  }
  const outputParent = path.dirname(outputPath);
  await mkdir(outputParent, { recursive: true, mode: 0o700 });
  const parentInfo = await lstat(outputParent);
  if (!parentInfo.isDirectory() || parentInfo.isSymbolicLink()) fail('Restore output parent must be a real directory.');
  try {
    await lstat(outputPath);
    fail('Restore output already exists; choose a new path so the live database is never overwritten accidentally.');
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }

  const privateInfo = await parsePrivateKey(await readFile(privateKeyFile, 'utf8'));
  const file = await open(backupPath, 'r');
  let headerEnd;
  let header;
  let iv;
  let wrappedKey;
  let authenticatedPrefix;
  let tag;
  try {
    if (archiveInfo.size < PREFIX_LENGTH + AUTH_TAG_LENGTH + 1) fail('Encrypted backup is too small.');
    const fixedPrefix = await readExactly(file, PREFIX_LENGTH, 0);
    if (!fixedPrefix.subarray(0, MAGIC.length).equals(MAGIC)) fail('Encrypted backup has an unknown file format.');
    const headerLength = fixedPrefix.readUInt32BE(MAGIC.length);
    if (headerLength < 2 || headerLength > MAX_HEADER_LENGTH) fail('Encrypted backup metadata length is invalid.');
    headerEnd = PREFIX_LENGTH + headerLength;
    if (headerEnd + AUTH_TAG_LENGTH + 1 >= archiveInfo.size) fail('Encrypted backup is truncated.');
    const encodedHeader = await readExactly(file, headerLength, PREFIX_LENGTH);
    authenticatedPrefix = Buffer.concat([fixedPrefix, encodedHeader]);
    ({ header, iv, wrappedKey } = parseHeader(encodedHeader));
    if (header.keyId !== privateInfo.keyId) fail('The supplied private key does not match this backup.');
    tag = await readExactly(file, AUTH_TAG_LENGTH, archiveInfo.size - AUTH_TAG_LENGTH);
  } finally {
    await file.close();
  }

  let dataKey;
  try {
    dataKey = privateDecrypt(
      {
        key: privateInfo.key,
        padding: constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: 'sha256',
      },
      wrappedKey,
    );
  } catch {
    fail('Unable to unwrap the backup data key with the supplied private key.');
  }
  if (dataKey.length !== 32) fail('Encrypted backup data key has an invalid length.');

  const decipher = createDecipheriv('aes-256-gcm', dataKey, iv, { authTagLength: AUTH_TAG_LENGTH });
  decipher.setAAD(authenticatedPrefix);
  decipher.setAuthTag(tag);
  const tempPath = `${outputPath}.partial-${process.pid}-${randomBytes(6).toString('hex')}`;
  const ciphertextStart = headerEnd;
  const ciphertextEnd = archiveInfo.size - AUTH_TAG_LENGTH - 1;
  let published = false;
  try {
    await pipeline(
      createReadStream(backupPath, { start: ciphertextStart, end: ciphertextEnd }),
      decipher,
      createGunzip(),
      createWriteStream(tempPath, { flags: 'wx', mode: 0o600 }),
    );
    await chmod(tempPath, 0o600);
    const restored = await open(tempPath, 'r+');
    try {
      await restored.sync();
    } finally {
      await restored.close();
    }
    verifyDatabase(tempPath);
    // link() publishes atomically without replacing a pre-existing destination.
    await link(tempPath, outputPath);
    await unlink(tempPath);
    published = true;
    return { path: outputPath, createdAt: header.createdAt, keyId: header.keyId };
  } finally {
    if (!published) await unlink(tempPath).catch(() => {});
  }
}

export async function pruneBackups(backupDir, retentionDays, now = Date.now()) {
  const days = positiveInteger(retentionDays, 'BACKUP_RETENTION_DAYS', 30);
  await assertPrivateDirectory(backupDir);
  const cutoff = now - days * 24 * 60 * 60 * 1000;
  const stalePartialCutoff = now - 24 * 60 * 60 * 1000;
  for (const name of await readdir(backupDir)) {
    const isBackup = BACKUP_FILE_RE.test(name);
    const isStalePartial = PARTIAL_FILE_RE.test(name);
    if (!isBackup && !isStalePartial) continue;
    const itemPath = path.join(backupDir, name);
    const info = await lstat(itemPath);
    if (!info.isFile() || info.isSymbolicLink()) continue;
    if (info.mtimeMs < (isBackup ? cutoff : stalePartialCutoff)) await unlink(itemPath);
  }
}

export async function runBackupOnce(env = process.env) {
  const result = await createEncryptedBackup({
    databasePath: env.DATABASE_PATH,
    backupDir: env.BACKUP_DIR,
    publicKeyFile: env.BACKUP_PUBLIC_KEY_FILE,
    tempDir: env.BACKUP_TMP_DIR || os.tmpdir(),
  });
  await pruneBackups(
    env.BACKUP_DIR,
    positiveInteger(env.BACKUP_RETENTION_DAYS, 'BACKUP_RETENTION_DAYS', 30),
  );
  return result;
}

export async function checkBackupHealth(env = process.env, now = Date.now()) {
  if (!env.BACKUP_DIR || !path.isAbsolute(env.BACKUP_DIR)) fail('BACKUP_DIR must be an absolute path.');
  const maxAge = positiveInteger(
    env.BACKUP_HEALTH_MAX_AGE_SECONDS,
    'BACKUP_HEALTH_MAX_AGE_SECONDS',
    Math.max(positiveInteger(env.BACKUP_INTERVAL_SECONDS, 'BACKUP_INTERVAL_SECONDS', 86400) * 3, 3600),
  );
  const entries = await readdir(env.BACKUP_DIR);
  let newest;
  for (const name of entries) {
    if (!BACKUP_FILE_RE.test(name)) continue;
    const info = await lstat(path.join(env.BACKUP_DIR, name));
    if (info.isFile() && !info.isSymbolicLink() && (!newest || info.mtimeMs > newest.mtimeMs)) {
      newest = { path: name, mtimeMs: info.mtimeMs, size: info.size };
    }
  }
  if (!newest || newest.size < PREFIX_LENGTH + AUTH_TAG_LENGTH + 1) fail('No usable encrypted backup exists yet.');
  const age = now - newest.mtimeMs;
  if (age < -60_000 || age > maxAge * 1000) fail('Most recent encrypted backup is outside the permitted freshness window.');
  return newest;
}

function delayOrSignal(milliseconds) {
  return new Promise((resolve) => {
    let timer;
    const finish = () => {
      if (timer) clearTimeout(timer);
      process.off('SIGTERM', finish);
      process.off('SIGINT', finish);
      resolve();
    };
    timer = setTimeout(finish, milliseconds);
    process.once('SIGTERM', finish);
    process.once('SIGINT', finish);
  });
}

async function runLoop() {
  const seconds = positiveInteger(process.env.BACKUP_INTERVAL_SECONDS, 'BACKUP_INTERVAL_SECONDS', 86400);
  let stopping = false;
  process.once('SIGTERM', () => { stopping = true; });
  process.once('SIGINT', () => { stopping = true; });
  while (!stopping) {
    let nextDelay = seconds * 1000;
    try {
      const result = await runBackupOnce();
      console.log(`[backup] encrypted snapshot saved: ${result.fileName}`);
    } catch (error) {
      console.error(`[backup] snapshot failed: ${error instanceof Error ? error.message : 'unknown error'}`);
      nextDelay = positiveInteger(process.env.BACKUP_RETRY_SECONDS, 'BACKUP_RETRY_SECONDS', 900) * 1000;
    }
    if (!stopping) await delayOrSignal(nextDelay);
  }
}

async function main(args) {
  if (args.includes('--health')) {
    const result = await checkBackupHealth();
    console.log(`[backup] healthy: ${result.path}`);
    return;
  }
  if (args.includes('--loop')) return runLoop();
  if (args.some((arg) => !['--once'].includes(arg))) fail('Usage: node server/src/backup.js [--once|--loop|--health]');
  const result = await runBackupOnce();
  console.log(`[backup] encrypted snapshot saved: ${result.fileName}`);
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath && import.meta.url === pathToFileURL(invokedPath).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`[backup] ${error instanceof Error ? error.message : 'unknown error'}`);
    process.exitCode = 1;
  });
}
