// /api/admin — platform oversight (role: admin). Read-heavy; writes are guarded.
import { Router } from 'express';
import { get, all, run, tx, notify } from '../db.js';
import { asyncH, fail, validate, validators, algiersNow, addDays } from '../lib.js';
import { requireAuth, requireRole } from '../middleware.js';

const router = Router();
router.use(requireAuth, requireRole('admin'));

const ACTIVE = "('pending','confirmed','reschedule_requested')";

/* ── GET /api/admin/stats — platform overview ───────────────────────────── */
router.get(
  '/stats',
  asyncH(async (req, res) => {
    const now = algiersNow();
    const patients = get("SELECT COUNT(*) AS c FROM users WHERE role = 'patient'").c;
    const doctors = get("SELECT COUNT(*) AS c FROM users WHERE role = 'doctor'").c;
    const verified = get("SELECT COUNT(*) AS c FROM doctor_profiles WHERE verified = 1").c;
    const pending = get("SELECT COUNT(*) AS c FROM doctor_profiles WHERE verified = 0").c;
    const appointmentsToday = get(
      `SELECT COUNT(*) AS c FROM appointments WHERE substr(start_time,1,10) = ? AND status IN ${ACTIVE}`,
      now.date,
    ).c;
    const appointmentsTotal = get('SELECT COUNT(*) AS c FROM appointments').c;
    const revenueMonth = get(
      `SELECT COALESCE(SUM(price),0) AS s FROM appointments WHERE status = 'completed' AND substr(start_time,1,7) = ?`,
      now.date.slice(0, 7),
    ).s;

    // 14-day booking trend
    const trend = [];
    for (let i = 13; i >= 0; i--) {
      const d = addDays(now.date, -i);
      const c = get('SELECT COUNT(*) AS c FROM appointments WHERE substr(start_time,1,10) = ?', d).c;
      trend.push({ date: d, count: c });
    }

    const specialtyMix = all(
      `SELECT p.specialty, COUNT(a.id) AS c
       FROM appointments a JOIN doctor_profiles p ON p.user_id = a.doctor_id
       GROUP BY p.specialty ORDER BY c DESC LIMIT 8`,
    );

    const recent = all(
      `SELECT a.id, a.start_time, a.status,
              u.first_name AS p_first, u.last_name AS p_last,
              d.first_name AS d_first, d.last_name AS d_last, p.specialty
       FROM appointments a
       JOIN users u ON u.id = a.patient_id
       JOIN users d ON d.id = a.doctor_id
       JOIN doctor_profiles p ON p.user_id = a.doctor_id
       ORDER BY a.created_at DESC LIMIT 8`,
    ).map((r) => ({
      id: r.id,
      startTime: r.start_time,
      status: r.status,
      patientName: `${r.p_first} ${r.p_last}`,
      doctorName: `${r.d_first} ${r.d_last}`,
      specialty: r.specialty,
    }));

    res.json({
      patients,
      doctors,
      verified,
      pending,
      appointmentsToday,
      appointmentsTotal,
      revenueMonth,
      trend,
      specialtyMix: specialtyMix.map((r) => ({ specialty: r.specialty, count: r.c })),
      recent,
    });
  }),
);

/* ── GET /api/admin/doctors — management list ───────────────────────────── */
router.get(
  '/doctors',
  asyncH(async (req, res) => {
    const q = (req.query.q || '').toString().toLowerCase();
    const filter = (req.query.filter || 'all').toString(); // all | pending | verified | suspended
    const params = [];
    let cond = "u.role = 'doctor'";
    if (q) {
      cond += ' AND (lower(u.first_name || \' \' || u.last_name) LIKE ? OR lower(u.email) LIKE ? OR lower(p.specialty) LIKE ?)';
      params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }
    if (filter === 'pending') cond += ' AND p.verified = 0';
    if (filter === 'verified') cond += ' AND p.verified = 1';
    if (filter === 'suspended') cond += " AND u.status = 'suspended'";
    const rows = all(
      `SELECT u.id, u.first_name, u.last_name, u.email, u.phone, u.wilaya, u.status, u.created_at,
              p.specialty, p.verified, p.price, p.rating, p.reviews_count, p.clinic_name, p.years_experience,
              (SELECT COUNT(*) FROM appointments a WHERE a.doctor_id = u.id) AS appointments
       FROM users u JOIN doctor_profiles p ON p.user_id = u.id
       WHERE ${cond} ORDER BY u.created_at DESC LIMIT 300`,
      ...params,
    );
    res.json({
      items: rows.map((r) => ({
        id: r.id,
        firstName: r.first_name,
        lastName: r.last_name,
        email: r.email,
        phone: r.phone,
        wilaya: r.wilaya,
        status: r.status,
        createdAt: r.created_at,
        specialty: r.specialty,
        verified: !!r.verified,
        price: r.price,
        rating: r.rating,
        reviewsCount: r.reviews_count,
        clinicName: r.clinic_name,
        yearsExperience: r.years_experience,
        appointments: r.appointments,
      })),
    });
  }),
);

/* ── PATCH /api/admin/doctors/:id/verify ────────────────────────────────── */
router.patch(
  '/doctors/:id/verify',
  asyncH(async (req, res) => {
    const verified = req.body?.verified ? 1 : 0;
    const id = Number(req.params.id);
    const doctor = get("SELECT id FROM users WHERE id = ? AND role = 'doctor'", id);
    if (!doctor) throw fail(404, 'NOT_FOUND', 'Doctor not found.');
    run('UPDATE doctor_profiles SET verified = ? WHERE user_id = ?', verified, id);
    notify(id, verified ? 'verified' : 'unverified', {}, '/doctor');
    res.json({ ok: true, verified: !!verified });
  }),
);

/* ── PATCH /api/admin/users/:id/status — suspend / restore ──────────────── */
router.patch(
  '/users/:id/status',
  asyncH(async (req, res) => {
    const status = req.body?.status === 'suspended' ? 'suspended' : 'active';
    const id = Number(req.params.id);
    const user = get('SELECT id, role FROM users WHERE id = ?', id);
    if (!user) throw fail(404, 'NOT_FOUND', 'User not found.');
    if (user.role === 'admin') throw fail(403, 'FORBIDDEN', 'Cannot suspend an administrator.');
    run('UPDATE users SET status = ?, updated_at = datetime(\'now\') WHERE id = ?', status, id);
    if (status === 'suspended') run('UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?', id);
    res.json({ ok: true, status });
  }),
);

/* ── GET /api/admin/patients ────────────────────────────────────────────── */
router.get(
  '/patients',
  asyncH(async (req, res) => {
    const q = (req.query.q || '').toString().toLowerCase();
    const params = [];
    let cond = "u.role = 'patient'";
    if (q) {
      cond += " AND (lower(u.first_name || ' ' || u.last_name) LIKE ? OR lower(u.email) LIKE ? OR u.phone LIKE ?)";
      params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }
    const rows = all(
      `SELECT u.id, u.first_name, u.last_name, u.email, u.phone, u.wilaya, u.commune, u.status, u.created_at,
              (SELECT COUNT(*) FROM appointments a WHERE a.patient_id = u.id) AS appointments,
              (SELECT COUNT(*) FROM favorites f WHERE f.patient_id = u.id) AS favorites
       FROM users u WHERE ${cond} ORDER BY u.created_at DESC LIMIT 300`,
      ...params,
    );
    res.json({
      items: rows.map((r) => ({
        id: r.id,
        firstName: r.first_name,
        lastName: r.last_name,
        email: r.email,
        phone: r.phone,
        wilaya: r.wilaya,
        commune: r.commune,
        status: r.status,
        createdAt: r.created_at,
        appointments: r.appointments,
        favorites: r.favorites,
      })),
    });
  }),
);

/* ── GET /api/admin/appointments — monitoring ───────────────────────────── */
router.get(
  '/appointments',
  asyncH(async (req, res) => {
    const status = (req.query.status || '').toString();
    const q = (req.query.q || '').toString().toLowerCase();
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Number(req.query.limit) || 25);
    const params = [];
    let cond = '1=1';
    if (status && status !== 'all') {
      cond += ' AND a.status = ?';
      params.push(status);
    }
    if (q) {
      cond += " AND (lower(u.first_name || ' ' || u.last_name) LIKE ? OR lower(d.first_name || ' ' || d.last_name) LIKE ?)";
      params.push(`%${q}%`, `%${q}%`);
    }
    const total = get(
      `SELECT COUNT(*) AS c FROM appointments a JOIN users u ON u.id = a.patient_id JOIN users d ON d.id = a.doctor_id WHERE ${cond}`,
      ...params,
    ).c;
    const rows = all(
      `SELECT a.*, u.first_name AS p_first, u.last_name AS p_last, u.phone AS p_phone,
              d.first_name AS d_first, d.last_name AS d_last, p.specialty
       FROM appointments a
       JOIN users u ON u.id = a.patient_id
       JOIN users d ON d.id = a.doctor_id
       JOIN doctor_profiles p ON p.user_id = a.doctor_id
       WHERE ${cond} ORDER BY a.start_time DESC LIMIT ? OFFSET ?`,
      ...params,
      limit,
      (page - 1) * limit,
    );
    res.json({
      total,
      page,
      pages: Math.max(1, Math.ceil(total / limit)),
      items: rows.map((r) => ({
        id: r.id,
        startTime: r.start_time,
        endTime: r.end_time,
        status: r.status,
        price: r.price,
        paymentMethod: r.payment_method,
        paymentStatus: r.payment_status,
        patient: { id: r.patient_id, name: `${r.p_first} ${r.p_last}`, phone: r.p_phone },
        doctor: { id: r.doctor_id, name: `${r.d_first} ${r.d_last}`, specialty: r.specialty },
      })),
    });
  }),
);

/* ── GET /api/admin/reports ─────────────────────────────────────────────── */
router.get(
  '/reports',
  asyncH(async (req, res) => {
    const now = algiersNow();
    // 12-month appointment + revenue series
    const monthly = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(Date.parse(now.date + '-01T00:00:00Z'));
      d.setUTCMonth(d.getUTCMonth() - i);
      const key = d.toISOString().slice(0, 7);
      const r = get(
        `SELECT COUNT(*) AS total,
                SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,
                SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled,
                COALESCE(SUM(CASE WHEN status = 'completed' THEN price ELSE 0 END),0) AS revenue
         FROM appointments WHERE substr(start_time,1,7) = ?`,
        key,
      );
      monthly.push({ month: key, total: r.total || 0, completed: r.completed || 0, cancelled: r.cancelled || 0, revenue: r.revenue || 0 });
    }
    const statusBreakdown = all('SELECT status, COUNT(*) AS c FROM appointments GROUP BY status').map((r) => ({
      status: r.status,
      count: r.c,
    }));
    const wilayaMix = all(
      `SELECT u.wilaya, COUNT(a.id) AS c FROM appointments a JOIN users u ON u.id = a.patient_id
       WHERE u.wilaya IS NOT NULL GROUP BY u.wilaya ORDER BY c DESC LIMIT 10`,
    ).map((r) => ({ wilaya: r.wilaya, count: r.c }));
    const newUsers = all(
      `SELECT role, COUNT(*) AS c FROM users WHERE created_at >= datetime('now','-30 days') GROUP BY role`,
    ).map((r) => ({ role: r.role, count: r.c }));
    res.json({ monthly, statusBreakdown, wilayaMix, newUsers });
  }),
);

/* ── Settings ───────────────────────────────────────────────────────────── */
const DEFAULT_SETTINGS = {
  platformName: 'Medirdv',
  bookingWindowDays: '30',
  cancellationPolicyHours: '6',
  maintenance: '0',
  supportEmail: 'support@medirdv.dz',
  defaultCurrency: 'DZD',
};

router.get('/settings', (req, res) => {
  const rows = all('SELECT key, value FROM settings');
  const out = { ...DEFAULT_SETTINGS };
  for (const r of rows) out[r.key] = r.value;
  res.json({ settings: out });
});

router.put('/settings', (req, res) => {
  const allowed = Object.keys(DEFAULT_SETTINGS);
  const body = req.body || {};
  tx(() => {
    for (const key of allowed) {
      if (body[key] === undefined) continue;
      const value = String(body[key]).slice(0, 500);
      run(
        'INSERT INTO settings (key, value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
        key,
        value,
      );
    }
  });
  const rows = all('SELECT key, value FROM settings');
  const out = { ...DEFAULT_SETTINGS };
  for (const r of rows) out[r.key] = r.value;
  res.json({ settings: out });
});

/* ── Contact messages ───────────────────────────────────────────────────── */
router.get('/messages', (req, res) => {
  const rows = all('SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 200');
  res.json({
    items: rows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      phone: r.phone,
      subject: r.subject,
      body: r.body,
      handled: !!r.handled,
      createdAt: r.created_at,
    })),
  });
});

router.patch('/messages/:id', (req, res) => {
  run('UPDATE contact_messages SET handled = ? WHERE id = ?', req.body?.handled ? 1 : 0, Number(req.params.id));
  res.json({ ok: true });
});

export default router;
