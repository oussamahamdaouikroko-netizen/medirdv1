// /api/doctors — public directory, profiles, slots, reviews + /api/contact.
import { Router } from 'express';
import { get, all, run, notify } from '../db.js';
import { asyncH, fail, rateLimit, validate, validators, algiersNow, addDays } from '../lib.js';
import { requireAuth } from '../middleware.js';
import { slotsForDate, availabilitySummary } from '../availability.js';
import { bookingWindowDays } from '../booking-window.js';

const router = Router();

/* Public platform flags used for informational banners (no private settings). */
router.get('/platform', (_req, res) => {
  const maintenance = get("SELECT value FROM settings WHERE key = 'maintenance'");
  const platformName = get("SELECT value FROM settings WHERE key = 'platformName'");
  const supportEmail = get("SELECT value FROM settings WHERE key = 'supportEmail'");
  res.json({
    maintenance: maintenance?.value === '1',
    platformName: platformName?.value || 'Medirdv',
    supportEmail: supportEmail?.value || 'support@medirdv.dz',
  });
});

const SPECIALTIES = [
  'General Practitioner',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Gynecologist',
  'Orthopedist',
  'Neurologist',
  'Ophthalmologist',
  'ENT Specialist',
  'Dentist',
  'Urologist',
  'Gastroenterologist',
  'Pulmonologist',
  'Endocrinologist',
  'Psychiatrist',
  'Rheumatologist',
  'Oncologist',
  'Allergist',
];

function doctorCard(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    specialty: row.specialty,
    degree: row.degree,
    clinicName: row.clinic_name,
    wilaya: row.wilaya,
    commune: row.commune,
    address: row.address,
    price: row.price,
    currency: row.currency,
    rating: row.rating,
    reviewsCount: row.reviews_count,
    yearsExperience: row.years_experience,
    verified: !!row.verified,
    acceptsCash: !!row.accepts_cash,
    acceptsBaridiMob: !!row.accepts_baridimob,
    languages: safeJson(row.languages, ['fr', 'ar']),
    consultationTypes: safeJson(row.consultation_types, ['in_person']),
    avatarUrl: row.avatar_url,
  };
}
function safeJson(s, fallback) {
  try {
    const v = JSON.parse(s);
    return Array.isArray(v) && v.length ? v : fallback;
  } catch {
    return fallback;
  }
}

/* ── GET /api/doctors — search & filter ─────────────────────────────────── */
router.get(
  '/doctors',
  asyncH(async (req, res) => {
    const q = (req.query.q || '').toString().trim().toLowerCase();
    const specialty = (req.query.specialty || '').toString();
    const wilaya = (req.query.wilaya || '').toString();
    const verified = (req.query.verified || '').toString();
    const sort = (req.query.sort || 'rating').toString();
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));

    const where = ["u.status = 'active'", "u.role = 'doctor'"];
    const params = [];
    if (q) {
      where.push('(lower(u.first_name || \' \' || u.last_name) LIKE ? OR lower(p.specialty) LIKE ? OR lower(p.clinic_name) LIKE ?)');
      params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }
    if (specialty) {
      where.push('p.specialty = ?');
      params.push(specialty);
    }
    if (wilaya) {
      where.push('u.wilaya = ?');
      params.push(wilaya.padStart(2, '0'));
    }
    if (verified === '1') where.push('p.verified = 1');
    const whereSql = `FROM users u JOIN doctor_profiles p ON p.user_id = u.id WHERE ${where.join(' AND ')}`;

    const total = get(`SELECT COUNT(*) AS c ${whereSql}`, ...params).c;
    const order =
      sort === 'price_asc'
        ? 'p.price ASC'
        : sort === 'price_desc'
          ? 'p.price DESC'
          : sort === 'experience'
            ? 'p.years_experience DESC'
            : 'p.verified DESC, p.rating DESC, p.reviews_count DESC';
    const rows = all(
      `SELECT u.id, u.first_name, u.last_name, u.wilaya, u.commune, u.avatar_url, p.*
       ${whereSql} ORDER BY ${order} LIMIT ? OFFSET ?`,
      ...params,
      limit,
      (page - 1) * limit,
    );
    res.json({ items: rows.map(doctorCard), total, page, pages: Math.max(1, Math.ceil(total / limit)) });
  }),
);

/* ── GET /api/doctors/specialties ───────────────────────────────────────── */
router.get('/doctors/specialties', (_req, res) => res.json({ items: SPECIALTIES }));

/* ── GET /api/doctors/:id — full public profile ─────────────────────────── */
router.get(
  '/doctors/:id',
  asyncH(async (req, res) => {
    const id = Number(req.params.id);
    const row = get(
      `SELECT u.id, u.first_name, u.last_name, u.wilaya, u.commune, u.avatar_url, u.created_at, p.*
       FROM users u JOIN doctor_profiles p ON p.user_id = u.id
       WHERE u.id = ? AND u.role = 'doctor' AND u.status = 'active'`,
      id,
    );
    if (!row) throw fail(404, 'NOT_FOUND', 'Doctor not found.');

    const reviews = all(
      `SELECT r.id, r.rating, r.comment, r.created_at, u.first_name, u.last_name
       FROM reviews r JOIN users u ON u.id = r.patient_id
       WHERE r.doctor_id = ? ORDER BY r.created_at DESC LIMIT 20`,
      id,
    ).map((r) => ({
      ...r,
      patientName: `${r.first_name} ${r.last_name.charAt(0)}.`,
      first_name: undefined,
      last_name: undefined,
    }));

    const hours = all('SELECT weekday, start_time, end_time, slot_minutes FROM working_hours WHERE doctor_id = ? ORDER BY weekday', id);
    const now = algiersNow();
    res.json({
      doctor: doctorCard({ ...row }),
      bio: row.bio,
      whatsapp: row.whatsapp,
      clinicName: row.clinic_name,
      address: row.address,
      degree: row.degree,
      yearsExperience: row.years_experience,
      acceptsCash: !!row.accepts_cash,
      acceptsBaridiMob: !!row.accepts_baridimob,
      joinedAt: row.created_at,
      reviews,
      workingHours: hours.map((h) => ({ weekday: h.weekday, start: h.start_time, end: h.end_time, slotMinutes: h.slot_minutes })),
      nextAvailable: availabilitySummary(id, now.date, Math.min(14, bookingWindowDays())).find((d) => d.count > 0) || null,
    });
  }),
);

/* ── GET /api/doctors/:id/slots?date= | ?days=N ─────────────────────────── */
router.get(
  '/doctors/:id/slots',
  asyncH(async (req, res) => {
    const id = Number(req.params.id);
    const doctor = get("SELECT id FROM users WHERE id = ? AND role = 'doctor'", id);
    if (!doctor) throw fail(404, 'NOT_FOUND', 'Doctor not found.');
    const now = algiersNow();

    if (req.query.date) {
      const date = String(req.query.date);
      if (date < now.date || date >= addDays(now.date, bookingWindowDays())) return res.json({ date, slots: [] });
      return res.json({ date, slots: slotsForDate(id, date, { includeTaken: true }) });
    }
    const days = Math.min(bookingWindowDays(), 30, Math.max(1, Number(req.query.days) || 7));
    const out = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(Date.parse(now.date + 'T00:00:00Z') + i * 86400000).toISOString().slice(0, 10);
      const slots = slotsForDate(id, d, { includeTaken: true });
      out.push({ date: d, slots, availableCount: slots.filter((s) => s.available).length });
    }
    res.json({ days: out });
  }),
);

/* ── POST /api/doctors/:id/reviews ──────────────────────────────────────── */
router.post(
  '/doctors/:id/reviews',
  requireAuth,
  asyncH(async (req, res) => {
    if (req.user.role !== 'patient') throw fail(403, 'FORBIDDEN', 'Only patients can leave reviews.');
    const doctorId = Number(req.params.id);
    const doctor = get("SELECT id FROM users WHERE id = ? AND role = 'doctor'", doctorId);
    if (!doctor) throw fail(404, 'NOT_FOUND', 'Doctor not found.');
    const body = validate(req.body, {
      rating: [(n) => validators.int(Number(n), 1, 5), 'Rating must be between 1 and 5.'],
      comment: [(s) => typeof s === 'string' && s.length <= 1000, 'Comment is too long.', true],
    });
    const hasVisit = get(
      "SELECT id FROM appointments WHERE patient_id = ? AND doctor_id = ? AND status = 'completed'",
      req.user.id,
      doctorId,
    );
    if (!hasVisit) throw fail(403, 'NO_VISIT', 'You can only review doctors you have visited.');
    run('INSERT INTO reviews (doctor_id, patient_id, rating, comment) VALUES (?,?,?,?)', doctorId, req.user.id, Number(body.rating), body.comment || '');
    const agg = get('SELECT AVG(rating) AS avg, COUNT(*) AS c FROM reviews WHERE doctor_id = ?', doctorId);
    run('UPDATE doctor_profiles SET rating = ?, reviews_count = ? WHERE user_id = ?', Math.round(agg.avg * 10) / 10, agg.c, doctorId);
    notify(doctorId, 'new_review', { rating: Number(body.rating) }, '/doctor');
    res.status(201).json({ ok: true });
  }),
);

/* ── POST /api/contact ──────────────────────────────────────────────────── */
router.post(
  '/contact',
  rateLimit({ windowMs: 60_000, max: 5 }),
  asyncH(async (req, res) => {
    const body = validate(req.body, {
      name: [validators.name, 'Your name is required.'],
      email: [validators.email, 'Please enter a valid email address.'],
      subject: [(s) => typeof s === 'string' && s.trim().length >= 3 && s.length <= 160, 'Subject is required.'],
      body: [(s) => typeof s === 'string' && s.trim().length >= 10 && s.length <= 4000, 'Message must be at least 10 characters.'],
      phone: [(s) => validators.phoneDZ(s), 'Invalid Algerian phone number.', true],
    });
    run(
      'INSERT INTO contact_messages (name, email, phone, subject, body) VALUES (?,?,?,?,?)',
      body.name,
      body.email.toLowerCase(),
      body.phone || null,
      body.subject,
      body.body,
    );
    res.status(201).json({ ok: true });
  }),
);

export default router;
