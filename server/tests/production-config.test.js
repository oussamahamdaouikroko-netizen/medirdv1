// Production configuration checks, including the JWT secret env/file paths.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const libUrl = new URL('../src/lib.js', import.meta.url).href;
const importLib = `await import(${JSON.stringify(libUrl)})`;

function runProductionConfig(overrides = {}) {
  const env = { ...process.env, NODE_ENV: 'production' };
  delete env.JWT_SECRET;
  delete env.JWT_SECRET_FILE;
  Object.assign(env, overrides);
  return spawnSync(process.execPath, ['--input-type=module', '-e', importLib], {
    encoding: 'utf8',
    env,
  });
}

test('production refuses absent, short and shipped example JWT secrets', () => {
  for (const secret of [undefined, 'too-short', 'medirdv-dev-secret-change-me-32chars!', 'change-me-in-production-32chars-min']) {
    const result = runProductionConfig(secret === undefined ? {} : { JWT_SECRET: secret });
    assert.notEqual(result.status, 0, `expected rejection for ${secret ? 'configured weak key' : 'missing key'}`);
    assert.match(result.stderr, /production requires a unique JWT secret of at least 32 bytes/);
  }
});

test('production accepts a sufficiently long injected environment secret', () => {
  const result = runProductionConfig({ JWT_SECRET: 'a'.repeat(64) });
  assert.equal(result.status, 0, result.stderr);
});

test('production accepts a secret mounted through JWT_SECRET_FILE', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'medirdv-secret-test-'));
  const secretPath = path.join(directory, 'jwt_secret');
  try {
    writeFileSync(secretPath, `${'b'.repeat(64)}\n`, { mode: 0o600 });
    const result = runProductionConfig({ JWT_SECRET_FILE: secretPath });
    assert.equal(result.status, 0, result.stderr);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
