// /api/me — profile, password, favorites, patient overview stats.
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { get, all, run, tx, notify } from '../db.js';
import { asyncH, fail, validate, validators, algiersNow, publicUser } from '../lib.js';
import { requireAuth, requireRole } from '../middleware.js';

const router = Router();
router.use(requireAuth);

/* ── GET /api/me ────────────────────────────────────────────────────────── */
router.get(
  '/',
  asyncH(async (req, res) => {
    const user = get('SELECT * FROM users WHERE id = ?', req.user.id);
    if (!user) throw fail(404, 'NOT_FOUND', 'User not found.');
    const payload = { user: publicUser(user) };
    if (user.role === 'doctor') payload.doctor = get('SELECT * FROM doctor_profiles WHERE user_id = ?', user.id) || null;
    res.json(payload);
  }),
);

/* ── PUT /api/me/profile ────────────────────────────────────────────────── */
router.put(
  '/profile',
  asyncH(async (req, res) => {
    const body = validate(req.body, {
      firstName: [validators.name, 'First name is required.', true],
      lastName: [validators.name, 'Last name is required.', true],
      phone: [validators.phoneDZ, 'Enter a valid Algerian phone number.', true],
      wilaya: [validators.wilaya, 'Invalid wilaya.', true],
      commune: [(s) => typeof s === 'string' && s.length <= 8, 'Invalid commune.', true],
      lang: [(s) => ['en', 'fr', 'ar'].includes(s), 'Invalid language.', true],
      avatarUrl: [(s) => typeof s !== 'string' || s.length <= 500, 'Invalid avatar.', true],
    });
    const sets = [];
    const params = [];
    for (const [k, v] of Object.entries(body)) {
      const col = { firstName: 'first_name', lastName: 'last_name', phone: 'phone', wilaya: 'wilaya', commune: 'commune', lang: 'lang', avatarUrl: 'avatar_url' }[k];
      sets.push(`${col} = ?`);
      params.push(k === 'wilaya' ? String(v).padStart(2, '0') : v);
    }
    if (sets.length) {
      sets.push("updated_at = datetime('now')");
      run(`UPDATE users SET ${sets.join(', ')} WHERE id = ?`, ...params, req.user.id);
    }
    const user = get('SELECT * FROM users WHERE id = ?', req.user.id);
    res.json({ user: publicUser(user) });
  }),
);

/* ── PUT /api/me/password ───────────────────────────────────────────────── */
router.put(
  '/password',
  asyncH(async (req, res) => {
    const body = validate(req.body, {
      currentPassword: [(s) => typeof s === 'string' && s.length > 0, 'Current password is required.'],
      newPassword: [validators.password, 'New password must be at least 8 characters.'],
    });
    const user = get('SELECT * FROM users WHERE id = ?', req.user.id);
    if (!(await bcrypt.compare(body.currentPassword, user.password_hash))) {
      throw fail(400, 'BAD_PASSWORD', 'Current password is incorrect.');
    }
    if (body.currentPassword === body.newPassword) throw fail(400, 'SAME_PASSWORD', 'New password must differ from the current one.');
    const hash = await bcrypt.hash(body.newPassword, 10);
    tx(() => {
      run('UPDATE users SET password_hash = ?, updated_at = datetime(\'now\') WHERE id = ?', hash, req.user.id);
      // All other sessions become invalid after a password change.
      run('UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?', req.user.id);
      notify(user.id, 'password_changed', {}, '/settings');
    });
    res.json({ ok: true });
  }),
);

/* ── Favorites ──────────────────────────────────────────────────────────── */
const FAV_SELECT = `
  SELECT u.id, u.first_name, u.last_name, u.avatar_url, u.wilaya, u.commune, p.*
  FROM favorites f
  JOIN users u ON u.id = f.doctor_id
  JOIN doctor_profiles p ON p.user_id = f.doctor_id
  WHERE f.patient_id = ?`;

function favShape(r) {
  return {
    id: r.id,
    firstName: r.first_name,
    lastName: r.last_name,
    avatarUrl: r.avatar_url,
    wilaya: r.wilaya,
    commune: r.commune,
    specialty: r.specialty,
    clinicName: r.clinic_name,
    price: r.price,
    rating: r.rating,
    reviewsCount: r.reviews_count,
    verified: !!r.verified,
    yearsExperience: r.years_experience,
  };
}

router.get('/favorites', requireRole('patient'), (req, res) => {
  res.json({ items: all(FAV_SELECT, req.user.id).map(favShape) });
});

router.post('/favorites/:doctorId', requireRole('patient'), (req, res) => {
  const doctorId = Number(req.params.doctorId);
  const doctor = get("SELECT id FROM users WHERE id = ? AND role = 'doctor'", doctorId);
  if (!doctor) throw fail(404, 'NOT_FOUND', 'Doctor not found.');
  run('INSERT OR IGNORE INTO favorites (patient_id, doctor_id) VALUES (?,?)', req.user.id, doctorId);
  res.status(201).json({ ok: true });
});

router.delete('/favorites/:doctorId', requireRole('patient'), (req, res) => {
  run('DELETE FROM favorites WHERE patient_id = ? AND doctor_id = ?', req.user.id, Number(req.params.doctorId));
  res.json({ ok: true });
});

/* ── GET /api/me/stats — patient overview ───────────────────────────────── */
router.get(
  '/stats',
  requireRole('patient'),
  asyncH(async (req, res) => {
    const now = algiersNow().datetime;
    const upcoming = get(
      `SELECT COUNT(*) AS c FROM appointments WHERE patient_id = ? AND status IN ('pending','confirmed','reschedule_requested') AND start_time >= ?`,
      req.user.id,
      now,
    ).c;
    const past = get(
      `SELECT COUNT(*) AS c FROM appointments WHERE patient_id = ? AND (start_time < ? OR status IN ('completed','cancelled','rejected'))`,
      req.user.id,
      now,
    ).c;
    const favorites = get('SELECT COUNT(*) AS c FROM favorites WHERE patient_id = ?', req.user.id).c;
    const next = get(
      `${APPT_PATIENT} WHERE a.patient_id = ? AND a.status IN ('pending','confirmed','reschedule_requested') AND a.start_time >= ? ORDER BY a.start_time ASC LIMIT 1`,
      req.user.id,
      now,
    );
    const byStatus = all(
      `SELECT status, COUNT(*) AS c FROM appointments WHERE patient_id = ? GROUP BY status`,
      req.user.id,
    );
    res.json({
      upcoming,
      past,
      favorites,
      next: next
        ? {
            id: next.id,
            startTime: next.start_time,
            endTime: next.end_time,
            status: next.status,
            type: next.type,
            doctor: {
              firstName: next.d_first,
              lastName: next.d_last,
              specialty: next.specialty,
              clinicName: next.clinic_name,
              wilaya: next.d_wilaya,
            },
          }
        : null,
      byStatus: Object.fromEntries(byStatus.map((r) => [r.status, r.c])),
    });
  }),
);

const APPT_PATIENT = `
  SELECT a.*,
         d.first_name AS d_first, d.last_name AS d_last, d.wilaya AS d_wilaya, d.commune AS d_commune,
         pr.specialty, pr.clinic_name, pr.price AS doctor_price, pr.whatsapp AS d_whatsapp
  FROM appointments a
  JOIN users d ON d.id = a.doctor_id
  JOIN doctor_profiles pr ON pr.user_id = a.doctor_id`;

export default router;
