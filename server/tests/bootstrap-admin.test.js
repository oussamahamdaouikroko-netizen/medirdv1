// Verify the one-time admin claim is serialized across concurrent bootstrap processes.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, test } from 'node:test';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const root = mkdtempSync(path.join(os.tmpdir(), 'medirdv-admin-bootstrap-test-'));
after(() => rmSync(root, { recursive: true, force: true }));

function runBootstrap(email, passwordFile, databasePath) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(repoRoot, 'server/src/bootstrap-admin.js')], {
      cwd: repoRoot,
      env: {
        ...process.env,
        DATABASE_PATH: databasePath,
        BOOTSTRAP_ADMIN_EMAIL: email,
        BOOTSTRAP_ADMIN_FIRST_NAME: 'Synthetic',
        BOOTSTRAP_ADMIN_LAST_NAME: 'Operator',
        BOOTSTRAP_ADMIN_PASSWORD_FILE: passwordFile,
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', (chunk) => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', (chunk) => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', (status) => resolve({ status, stdout, stderr }));
  });
}

test('only one concurrent first-admin bootstrap can commit, and passwords are not logged', async () => {
  const databasePath = path.join(root, 'bootstrap.db');
  const passwordFile = path.join(root, 'admin-password');
  const password = 'synthetic-test-password-not-a-real-credential-93';
  writeFileSync(passwordFile, `${password}\n`, { mode: 0o600 });
  const dbModule = new URL('../src/db.js', import.meta.url).href;
  const init = spawnSync(process.execPath, ['--input-type=module', '-e', `const { default: db } = await import(${JSON.stringify(dbModule)}); db.close();`], {
    cwd: repoRoot,
    env: { ...process.env, DATABASE_PATH: databasePath },
    encoding: 'utf8',
  });
  assert.equal(init.status, 0, init.stderr);

  const emails = ['first.synthetic@example.invalid', 'second.synthetic@example.invalid'];
  const results = await Promise.all(emails.map((email) => runBootstrap(email, passwordFile, databasePath)));
  assert.deepEqual(results.map((result) => result.status).sort(), [0, 1]);
  for (const [index, result] of results.entries()) {
    const output = `${result.stdout}${result.stderr}`;
    assert.equal(output.includes(password), false, 'password must never appear in process output');
    assert.equal(output.includes(emails[index]), false, 'admin email must not appear in bootstrap logs');
  }

  const db = new DatabaseSync(databasePath, { readOnly: true });
  try {
    const admins = db.prepare("SELECT email FROM users WHERE role = 'admin'").all();
    assert.equal(admins.length, 1);
    assert.ok(emails.includes(admins[0].email));
  } finally {
    db.close();
  }

  const later = await runBootstrap('third.synthetic@example.invalid', passwordFile, databasePath);
  assert.equal(later.status, 1);
  assert.match(later.stderr, /An admin already exists/);
  assert.equal(`${later.stdout}${later.stderr}`.includes(password), false);
  assert.equal(`${later.stdout}${later.stderr}`.includes('third.synthetic@example.invalid'), false);
});
