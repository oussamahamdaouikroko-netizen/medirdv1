// Medirdv API — shared helpers: time (Africa/Algiers), JWT, validation, rate limiting.
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';

const DEV_SECRET = 'medirdv-dev-secret-change-me-32chars!';
const EXAMPLE_SECRET = 'change-me-in-production-32chars-min';
const envSecret = (process.env.JWT_SECRET || '').trim();
let fileSecret = '';
if (process.env.JWT_SECRET_FILE) {
  try {
    fileSecret = readFileSync(process.env.JWT_SECRET_FILE, 'utf8').trim();
  } catch {
    console.error('[medirdv] FATAL: JWT_SECRET_FILE is set but cannot be read.');
    process.exit(1);
  }
}
const configuredSecret = envSecret || fileSecret;
const SECRET = configuredSecret || DEV_SECRET;
const weakProductionSecret =
  !configuredSecret ||
  Buffer.byteLength(configuredSecret, 'utf8') < 32 ||
  configuredSecret === DEV_SECRET ||
  configuredSecret === EXAMPLE_SECRET;
if (process.env.NODE_ENV === 'production' && weakProductionSecret) {
  console.error('[medirdv] FATAL: production requires a unique JWT secret of at least 32 bytes.');
  process.exit(1);
}

export const ACCESS_TTL = Number(process.env.ACCESS_TOKEN_TTL || 900);
export const REFRESH_TTL = Number(process.env.REFRESH_TOKEN_TTL || 604800);

/* ── Tokens ─────────────────────────────────────────────────────────────── */
export function signAccessToken(user) {
  return jwt.sign({ sub: String(user.id), role: user.role, email: user.email }, SECRET, {
    expiresIn: ACCESS_TTL,
  });
}
export function verifyAccessToken(token) {
  return jwt.verify(token, SECRET);
}
export function newRefreshToken() {
  const token = crypto.randomBytes(48).toString('hex');
  return { token, hash: hashToken(token) };
}
export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

/* ── Algeria wall-clock time (Africa/Algiers, UTC+1, no DST) ────────────── */
const DZ_FMT = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Algiers',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});
export function algiersNow() {
  const p = {};
  for (const { type, value } of DZ_FMT.formatToParts(new Date())) p[type] = value;
  const date = `${p.year}-${p.month}-${p.day}`;
  const time = `${p.hour}:${p.minute}:${p.second}`;
  return { date, time, datetime: `${date}T${time}`, minute: `${date}T${p.hour}:${p.minute}` };
}
export function weekdayOf(dateStr) {
  // dateStr: YYYY-MM-DD → 0=Sunday … 6=Saturday (Algiers civil date)
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
export function isValidDate(s) {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s + 'T00:00:00Z'));
}
export function isValidTime(s) {
  return typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
}
export function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return dt.toISOString().slice(0, 10);
}

/* ── Validation ─────────────────────────────────────────────────────────── */
export const validators = {
  email: (s) => typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim()) && s.length <= 160,
  // Algerian numbers: national 10-digit format 0[5-7]XXXXXXXX, or international
  // +213 / 00213 followed by 5–7XXXXXXXX (optionally keeping the trunk 0).
  phoneDZ: (s) => {
    if (typeof s !== 'string') return false;
    const clean = s.replace(/[\s().-]/g, '');
    return /^(?:\+213|00213)?0?[5-7]\d{8}$/.test(clean);
  },
  password: (s) => typeof s === 'string' && s.length >= 8 && s.length <= 128,
  name: (s) => typeof s === 'string' && s.trim().length >= 2 && s.trim().length <= 80,
  wilaya: (s) => typeof s === 'string' && /^\d{1,2}$/.test(s),
  text: (s, max = 2000) => typeof s === 'string' && s.length <= max,
  int: (n, min, max) => Number.isInteger(n) && n >= min && n <= max,
};

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function fail(status, code, message) {
  return new ApiError(status, code, message);
}

/** Validate `req.body` against a spec: { field: [validatorFn, errorMessage, optional?] } */
export function validate(body, spec) {
  const out = {};
  const errors = [];
  for (const [field, [fn, msg, optional]] of Object.entries(spec)) {
    const value = body?.[field];
    if (value === undefined || value === null || value === '') {
      if (!optional) errors.push({ field, message: msg });
      continue;
    }
    if (!fn(value)) errors.push({ field, message: msg });
    else out[field] = typeof value === 'string' ? value.trim() : value;
  }
  if (errors.length) throw fail(400, 'VALIDATION', errors[0].message);
  return out;
}

export const asyncH = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/* ── Rate limiting (in-memory sliding window) ───────────────────────────── */
const buckets = new Map();
export function rateLimit({ windowMs = 60_000, max = 30, keyFn } = {}) {
  return (req, res, next) => {
    const key = (keyFn ? keyFn(req) : `${req.ip}:${req.baseUrl}${req.path}`) + '';
    const now = Date.now();
    let b = buckets.get(key);
    if (!b || now - b.start > windowMs) {
      b = { start: now, count: 0 };
      buckets.set(key, b);
    }
    b.count += 1;
    if (b.count > max) {
      return res.status(429).json({ error: { code: 'RATE_LIMITED', message: 'Too many requests, please retry later.' } });
    }
    next();
  };
}
setInterval(() => {
  const now = Date.now();
  for (const [k, b] of buckets) if (now - b.start > 300_000) buckets.delete(k);
}, 120_000).unref?.();

export function publicUser(u) {
  return {
    id: u.id,
    email: u.email,
    role: u.role,
    firstName: u.first_name,
    lastName: u.last_name,
    phone: u.phone ?? null,
    wilaya: u.wilaya ?? null,
    commune: u.commune ?? null,
    avatarUrl: u.avatar_url ?? null,
    lang: u.lang ?? 'fr',
    status: u.status,
    createdAt: u.created_at,
  };
}
