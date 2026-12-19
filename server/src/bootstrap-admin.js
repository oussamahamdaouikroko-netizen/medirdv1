// One-time, offline first-admin bootstrap. Never seeds demo users or logs a password.
import bcrypt from 'bcryptjs';
import { readFileSync } from 'node:fs';
import db, { get, run } from './db.js';

function required(value, label, maxLength = 80) {
  const result = typeof value === 'string' ? value.trim() : '';
  if (result.length < 2 || result.length > maxLength) throw new Error(`${label} is required and must be at most ${maxLength} characters.`);
  return result;
}

try {
  const email = required(process.env.BOOTSTRAP_ADMIN_EMAIL, 'BOOTSTRAP_ADMIN_EMAIL', 160).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error('BOOTSTRAP_ADMIN_EMAIL must be a valid email address.');
  const firstName = required(process.env.BOOTSTRAP_ADMIN_FIRST_NAME, 'BOOTSTRAP_ADMIN_FIRST_NAME');
  const lastName = required(process.env.BOOTSTRAP_ADMIN_LAST_NAME, 'BOOTSTRAP_ADMIN_LAST_NAME');
  const passwordFile = process.env.BOOTSTRAP_ADMIN_PASSWORD_FILE;
  if (!passwordFile) throw new Error('Set BOOTSTRAP_ADMIN_PASSWORD_FILE to a protected file outside the repository.');
  const password = readFileSync(passwordFile, 'utf8').trim();
  if (password.length < 16 || password.length > 128) throw new Error('Bootstrap password must be between 16 and 128 characters.');

  const passwordHash = await bcrypt.hash(password, 12);
  // Serialize competing one-time bootstraps so simultaneous commands cannot
  // each observe an empty admin table and create multiple administrators.
  db.exec('BEGIN IMMEDIATE');
  try {
    if (get("SELECT id FROM users WHERE role = 'admin' LIMIT 1")) {
      throw new Error('An admin already exists. Bootstrap is only allowed before the first admin is created.');
    }
    if (get('SELECT id FROM users WHERE email = ?', email)) throw new Error('That email already belongs to an account.');
    run(
      `INSERT INTO users (email, password_hash, role, first_name, last_name, lang)
       VALUES (?, ?, 'admin', ?, ?, 'fr')`,
      email,
      passwordHash,
      firstName,
      lastName,
    );
    db.exec('COMMIT');
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch {}
    throw error;
  }
  console.log(`[bootstrap] Initial admin account created for ${email}. Remove the temporary password file now.`);
} catch (error) {
  console.error(`[bootstrap] ${error instanceof Error ? error.message : 'Admin bootstrap failed.'}`);
  process.exitCode = 1;
} finally {
  db.close();
}
