// Medirdv database: node:sqlite connection, migrations and query helpers.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(
  process.env.DATABASE_PATH || path.join(__dirname, '..', 'data', 'medirdv.db'),
);
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;
`);

/* ── Migrations ─────────────────────────────────────────────────────────── */
const MIGRATIONS = [
  {
    name: '001_init',
    sql: `
CREATE TABLE users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('patient','doctor','admin')),
  first_name    TEXT NOT NULL,
  last_name     TEXT NOT NULL,
  phone         TEXT,
  wilaya        TEXT,
  commune       TEXT,
  avatar_url    TEXT,
  lang          TEXT NOT NULL DEFAULT 'fr',
  status        TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','suspended')),
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE doctor_profiles (
  user_id            INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  specialty          TEXT NOT NULL,
  bio                TEXT DEFAULT '',
  degree             TEXT DEFAULT '',
  years_experience   INTEGER NOT NULL DEFAULT 0,
  clinic_name        TEXT DEFAULT '',
  address            TEXT DEFAULT '',
  price              INTEGER NOT NULL DEFAULT 3000,
  currency           TEXT NOT NULL DEFAULT 'DZD',
  whatsapp           TEXT,
  languages          TEXT NOT NULL DEFAULT '["fr","ar"]',
  consultation_types TEXT NOT NULL DEFAULT '["in_person"]',
  verified           INTEGER NOT NULL DEFAULT 0,
  rating             REAL NOT NULL DEFAULT 4.5,
  reviews_count      INTEGER NOT NULL DEFAULT 0,
  accepts_cash       INTEGER NOT NULL DEFAULT 1,
  accepts_baridimob  INTEGER NOT NULL DEFAULT 0,
  created_at         TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE working_hours (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  doctor_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  weekday      INTEGER NOT NULL CHECK (weekday BETWEEN 0 AND 6),
  start_time   TEXT NOT NULL,
  end_time     TEXT NOT NULL,
  slot_minutes INTEGER NOT NULL DEFAULT 30,
  UNIQUE (doctor_id, weekday)
);

CREATE TABLE time_off (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  doctor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date      TEXT NOT NULL,
  reason    TEXT DEFAULT '',
  UNIQUE (doctor_id, date)
);

CREATE TABLE appointments (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  doctor_id           INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  patient_id          INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  start_time          TEXT NOT NULL,
  end_time            TEXT NOT NULL,
  status              TEXT NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending','confirmed','reschedule_requested','completed','cancelled','rejected')),
  type                TEXT NOT NULL DEFAULT 'consultation',
  reason              TEXT DEFAULT '',
  notes               TEXT DEFAULT '',
  price               INTEGER NOT NULL DEFAULT 0,
  payment_method      TEXT NOT NULL DEFAULT 'cash' CHECK (payment_method IN ('cash','baridimob')),
  payment_status      TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid','paid')),
  requested_start_time TEXT,
  created_at          TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at          TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Double-booking guard: a slot can hold at most one *active* appointment.
CREATE UNIQUE INDEX ux_appt_slot
  ON appointments (doctor_id, start_time)
  WHERE status IN ('pending','confirmed','reschedule_requested');
CREATE INDEX ix_appt_patient ON appointments (patient_id, start_time);
CREATE INDEX ix_appt_doctor  ON appointments (doctor_id, start_time);

CREATE TABLE favorites (
  patient_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  doctor_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (patient_id, doctor_id)
);

CREATE TABLE reviews (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  doctor_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  patient_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment    TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX ix_reviews_doctor ON reviews (doctor_id);

CREATE TABLE notifications (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type       TEXT NOT NULL,
  payload    TEXT NOT NULL DEFAULT '{}',
  link       TEXT,
  read       INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX ix_notif_user ON notifications (user_id, read, created_at);

CREATE TABLE refresh_tokens (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  revoked    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE contact_messages (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  subject    TEXT NOT NULL,
  body       TEXT NOT NULL,
  handled    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`,
  },
];

db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
  name TEXT PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT (datetime('now'))
);`);
const applied = new Set(db.prepare('SELECT name FROM schema_migrations').all().map((r) => r.name));
for (const m of MIGRATIONS) {
  if (applied.has(m.name)) continue;
  db.exec('BEGIN');
  try {
    db.exec(m.sql);
    db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run(m.name);
    db.exec('COMMIT');
    console.log(`[db] migration applied: ${m.name}`);
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

/* ── Helpers ────────────────────────────────────────────────────────────── */
export function tx(fn) {
  db.exec('BEGIN');
  try {
    const r = fn();
    db.exec('COMMIT');
    return r;
  } catch (e) {
    try {
      db.exec('ROLLBACK');
    } catch {}
    throw e;
  }
}

export function get(sql, ...params) {
  return db.prepare(sql).get(...params);
}
export function all(sql, ...params) {
  return db.prepare(sql).all(...params);
}
export function run(sql, ...params) {
  return db.prepare(sql).run(...params);
}

export function notify(userId, type, payload = {}, link = null) {
  run(
    'INSERT INTO notifications (user_id, type, payload, link) VALUES (?,?,?,?)',
    userId,
    type,
    JSON.stringify(payload),
    link,
  );
}

export default db;
