// /api/auth — registration, login, refresh-token rotation, session introspection.
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { get, run, tx, all, notify } from '../db.js';
import {
  validate,
  validators,
  signAccessToken,
  newRefreshToken,
  hashToken,
  algiersNow,
  asyncH,
  fail,
  rateLimit,
  publicUser,
  REFRESH_TTL,
  ACCESS_TTL,
} from '../lib.js';
import { requireAuth } from '../middleware.js';

const router = Router();
const COOKIE = 'medirdv_rt';

function setRefreshCookie(res, token) {
  const maxAge = REFRESH_TTL * 1000;
  res.cookie?.(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/auth',
    maxAge,
  });
  // Fallback when cookie-parser is absent: set header manually.
  if (!res.cookie) {
    res.setHeader(
      'Set-Cookie',
      `${COOKIE}=${token}; HttpOnly; SameSite=Lax; Path=/api/auth; Max-Age=${REFRESH_TTL}${
        process.env.NODE_ENV === 'production' ? '; Secure' : ''
      }`,
    );
  }
}
function clearRefreshCookie(res) {
  if (res.cookie) res.clearCookie(COOKIE, { path: '/api/auth' });
  else res.setHeader('Set-Cookie', `${COOKIE}=; HttpOnly; Path=/api/auth; Max-Age=0`);
}
function readCookie(req, name) {
  const raw = req.headers.cookie || '';
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

function issueSession(res, user) {
  const accessToken = signAccessToken(user);
  const { token: refresh, hash } = newRefreshToken();
  const expires = new Date(Date.now() + REFRESH_TTL * 1000).toISOString();
  run('INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES (?,?,?)', user.id, hash, expires);
  setRefreshCookie(res, refresh);
  return { user: publicUser(user), accessToken, expiresIn: ACCESS_TTL };
}

/* ── POST /api/auth/register ────────────────────────────────────────────── */
router.post(
  '/register',
  rateLimit({ windowMs: 60_000, max: 12 }),
  asyncH(async (req, res) => {
    const b = req.body || {};
    const role = b.role === 'doctor' ? 'doctor' : b.role === 'admin' ? null : 'patient';
    if (!role) throw fail(400, 'VALIDATION', 'Invalid role.');
    const base = validate(b, {
      email: [validators.email, 'Please enter a valid email address.'],
      password: [validators.password, 'Password must be at least 8 characters.'],
      firstName: [validators.name, 'First name is required.'],
      lastName: [validators.name, 'Last name is required.'],
      phone: [validators.phoneDZ, 'Please enter a valid Algerian phone number (e.g. 0550 12 34 56).'],
      wilaya: [validators.wilaya, 'Please select your wilaya.'],
      commune: [(s) => typeof s === 'string' && s.length <= 8, 'Invalid commune.', true],
      lang: [(s) => ['en', 'fr', 'ar'].includes(s), 'Invalid language.', true],
    });
    if (get('SELECT id FROM users WHERE email = ?', base.email.toLowerCase())) {
      throw fail(409, 'EMAIL_TAKEN', 'An account with this email already exists.');
    }

    let extra = {};
    if (role === 'doctor') {
      extra = validate(b, {
        specialty: [(s) => typeof s === 'string' && s.length >= 3 && s.length <= 80, 'Specialty is required.'],
        degree: [(s) => typeof s !== 'string' || s.length <= 120, 'Invalid degree.', true],
        yearsExperience: [(n) => n === undefined || validators.int(Number(n), 0, 60), 'Experience must be 0–60 years.', true],
        clinicName: [(s) => typeof s !== 'string' || s.length <= 120, 'Invalid clinic name.', true],
        address: [(s) => typeof s !== 'string' || s.length <= 200, 'Invalid address.', true],
        price: [(n) => n === undefined || validators.int(Number(n), 0, 100000), 'Invalid consultation fee.', true],
        whatsapp: [(s) => typeof s !== 'string' || validators.phoneDZ(s), 'Invalid WhatsApp number.', true],
        bio: [(s) => typeof s !== 'string' || s.length <= 2000, 'Bio is too long.', true],
      });
    }

    const passwordHash = await bcrypt.hash(base.password, 10);
    const lang = base.lang || 'fr';
    const user = tx(() => {
      const r = run(
        `INSERT INTO users (email, password_hash, role, first_name, last_name, phone, wilaya, commune, lang)
         VALUES (?,?,?,?,?,?,?,?,?)`,
        base.email.toLowerCase(),
        passwordHash,
        role,
        base.firstName,
        base.lastName,
        base.phone || null,
        base.wilaya || null,
        base.commune || null,
        lang,
      );
      const id = Number(r.lastInsertRowid);
      if (role === 'doctor') {
        run(
          `INSERT INTO doctor_profiles (user_id, specialty, bio, degree, years_experience, clinic_name, address, price, whatsapp)
           VALUES (?,?,?,?,?,?,?,?,?)`,
          id,
          extra.specialty,
          extra.bio || '',
          extra.degree || '',
          Number(extra.yearsExperience || 0),
          extra.clinicName || '',
          extra.address || '',
          Number(extra.price ?? 3000),
          extra.whatsapp || null,
        );
        // Sensible default schedule: Mon–Sat 09:00–17:00, 30-minute slots.
        for (let wd = 1; wd <= 6; wd++) {
          run(
            'INSERT INTO working_hours (doctor_id, weekday, start_time, end_time, slot_minutes) VALUES (?,?,?,?,30)',
            id,
            wd,
            '09:00',
            '17:00',
          );
        }
        notify(id, 'welcome_doctor', {}, '/doctor/availability');
      } else {
        notify(id, 'welcome_patient', {}, '/');
      }
      return get('SELECT * FROM users WHERE id = ?', id);
    });

    res.status(201).json(issueSession(res, user));
  }),
);

/* ── POST /api/auth/login ───────────────────────────────────────────────── */
router.post(
  '/login',
  rateLimit({ windowMs: 60_000, max: 15, keyFn: (req) => `login:${req.ip}:${(req.body?.email || '').toLowerCase()}` }),
  asyncH(async (req, res) => {
    const { email, password } = req.body || {};
    if (!validators.email(email || '') || typeof password !== 'string') {
      throw fail(400, 'VALIDATION', 'Email and password are required.');
    }
    const user = get('SELECT * FROM users WHERE email = ?', email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      throw fail(401, 'BAD_CREDENTIALS', 'Incorrect email or password.');
    }
    if (user.status === 'suspended') throw fail(403, 'SUSPENDED', 'This account has been suspended.');
    res.json(issueSession(res, user));
  }),
);

/* ── POST /api/auth/refresh — rotating refresh token ────────────────────── */
router.post(
  '/refresh',
  rateLimit({ windowMs: 60_000, max: 60 }),
  asyncH(async (req, res) => {
    const token = readCookie(req, COOKIE);
    if (!token) throw fail(401, 'NO_REFRESH', 'No session.');
    const hash = hashToken(token);
    const row = get('SELECT * FROM refresh_tokens WHERE token_hash = ?', hash);
    if (!row) throw fail(401, 'INVALID_REFRESH', 'Invalid session.');
    if (row.revoked) {
      // Token reuse → assume theft, revoke every session for this user.
      run('UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?', row.user_id);
      throw fail(401, 'REFRESH_REUSED', 'Session revoked, please sign in again.');
    }
    if (row.expires_at < new Date().toISOString()) {
      throw fail(401, 'EXPIRED_REFRESH', 'Session expired, please sign in again.');
    }
    const user = get('SELECT * FROM users WHERE id = ?', row.user_id);
    if (!user || user.status === 'suspended') throw fail(401, 'INVALID_REFRESH', 'Invalid session.');

    run('UPDATE refresh_tokens SET revoked = 1 WHERE id = ?', row.id);
    res.json(issueSession(res, user));
  }),
);

/* ── POST /api/auth/logout ──────────────────────────────────────────────── */
router.post('/logout', (req, res) => {
  const token = readCookie(req, COOKIE);
  if (token) run('UPDATE refresh_tokens SET revoked = 1 WHERE token_hash = ?', hashToken(token));
  clearRefreshCookie(res);
  res.json({ ok: true });
});

/* ── GET /api/auth/me ───────────────────────────────────────────────────── */
router.get(
  '/me',
  requireAuth,
  asyncH(async (req, res) => {
    const user = get('SELECT * FROM users WHERE id = ?', req.user.id);
    if (!user) throw fail(401, 'INVALID_TOKEN', 'Session invalid.');
    const payload = { user: publicUser(user) };
    if (user.role === 'doctor') {
      payload.doctor = get('SELECT * FROM doctor_profiles WHERE user_id = ?', user.id) || null;
    }
    res.json(payload);
  }),
);

export default router;
