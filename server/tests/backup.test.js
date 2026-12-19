// Backup/restore tests use synthetic rows only and a disposable WAL-mode database.
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import {
  checkBackupHealth,
  createEncryptedBackup,
  pruneBackups,
  restoreEncryptedBackup,
} from '../src/backup.js';

const root = mkdtempSync(path.join(os.tmpdir(), 'medirdv-backup-test-'));
after(() => rmSync(root, { recursive: true, force: true }));

function writeKeyPair(name) {
  const pair = generateKeyPairSync('rsa', {
    modulusLength: 3072,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });
  const publicKeyFile = path.join(root, `${name}-public.pem`);
  const privateKeyFile = path.join(root, `${name}-private.pem`);
  writeFileSync(publicKeyFile, pair.publicKey, { mode: 0o644 });
  writeFileSync(privateKeyFile, pair.privateKey, { mode: 0o600 });
  return { publicKeyFile, privateKeyFile };
}

test('encrypted WAL snapshot restores, rejects tampering/wrong keys, and prunes by retention', async () => {
  const databasePath = path.join(root, 'source.db');
  const backupDir = path.join(root, 'backups');
  const restoreDir = path.join(root, 'restore');
  const source = new DatabaseSync(databasePath);
  source.exec('PRAGMA journal_mode=WAL; CREATE TABLE synthetic_records (id INTEGER PRIMARY KEY, value TEXT NOT NULL);');
  source.prepare('INSERT INTO synthetic_records (value) VALUES (?)').run('synthetic-before-snapshot');
  const primaryKeys = writeKeyPair('primary');
  const otherKeys = writeKeyPair('other');

  try {
    const backup = await createEncryptedBackup({ databasePath, backupDir, publicKeyFile: primaryKeys.publicKeyFile });
    const archive = readFileSync(backup.path);
    assert.ok(archive.length > 100);
    assert.equal(archive.includes(Buffer.from('synthetic-before-snapshot')), false, 'plaintext marker must not appear in ciphertext');
    assert.equal((await checkBackupHealth({ BACKUP_DIR: backupDir, BACKUP_HEALTH_MAX_AGE_SECONDS: '3600' })).path, backup.fileName);

    // A later commit must not leak into the already-created snapshot.
    source.prepare('INSERT INTO synthetic_records (value) VALUES (?)').run('synthetic-after-snapshot');
    mkdirSync(restoreDir, { mode: 0o700 });
    const restoredPath = path.join(restoreDir, 'restored.db');
    await restoreEncryptedBackup({ backupPath: backup.path, privateKeyFile: primaryKeys.privateKeyFile, outputPath: restoredPath });
    const restored = new DatabaseSync(restoredPath, { readOnly: true });
    try {
      assert.equal(restored.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
      const values = restored.prepare('SELECT value FROM synthetic_records ORDER BY id').all().map((row) => row.value);
      assert.deepEqual(values, ['synthetic-before-snapshot']);
    } finally {
      restored.close();
    }

    const existingPath = path.join(restoreDir, 'do-not-overwrite.db');
    writeFileSync(existingPath, 'preserve-existing-file');
    await assert.rejects(
      restoreEncryptedBackup({ backupPath: backup.path, privateKeyFile: primaryKeys.privateKeyFile, outputPath: existingPath }),
      /already exists/,
    );
    assert.equal(readFileSync(existingPath, 'utf8'), 'preserve-existing-file');

    const wrongKeyPath = path.join(restoreDir, 'wrong-key.db');
    await assert.rejects(
      restoreEncryptedBackup({ backupPath: backup.path, privateKeyFile: otherKeys.privateKeyFile, outputPath: wrongKeyPath }),
      /does not match/,
    );
    assert.equal(existsSync(wrongKeyPath), false);

    const tamperedPath = path.join(root, 'tampered.mrdv');
    const tampered = Buffer.from(archive);
    tampered[tampered.length - 1] ^= 0x01;
    writeFileSync(tamperedPath, tampered, { mode: 0o600 });
    const tamperedOutput = path.join(restoreDir, 'tampered.db');
    await assert.rejects(
      restoreEncryptedBackup({ backupPath: tamperedPath, privateKeyFile: primaryKeys.privateKeyFile, outputPath: tamperedOutput }),
    );
    assert.equal(existsSync(tamperedOutput), false, 'unauthenticated plaintext must never be published');

    const metadataTampered = Buffer.from(archive);
    const createdAtOffset = metadataTampered.indexOf(Buffer.from(backup.createdAt));
    assert.ok(createdAtOffset > 0, 'encrypted header should record its snapshot timestamp');
    metadataTampered[createdAtOffset] = metadataTampered[createdAtOffset] === 0x32 ? 0x33 : 0x32;
    const metadataPath = path.join(root, 'metadata-tampered.mrdv');
    writeFileSync(metadataPath, metadataTampered, { mode: 0o600 });
    const metadataOutput = path.join(restoreDir, 'metadata-tampered.db');
    await assert.rejects(
      restoreEncryptedBackup({ backupPath: metadataPath, privateKeyFile: primaryKeys.privateKeyFile, outputPath: metadataOutput }),
    );
    assert.equal(existsSync(metadataOutput), false, 'tampered authenticated metadata must not be published');

    const stalePath = path.join(backupDir, 'medirdv-20000101T000000Z-0123456789ab.mrdv');
    writeFileSync(stalePath, 'expired encrypted backup', { mode: 0o600 });
    utimesSync(stalePath, new Date('2000-01-01T00:00:00Z'), new Date('2000-01-01T00:00:00Z'));
    await pruneBackups(backupDir, 30);
    assert.equal(existsSync(stalePath), false);
    assert.equal(existsSync(backup.path), true);
  } finally {
    source.close();
  }
});
