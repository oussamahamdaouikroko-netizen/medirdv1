// /api/doctor — dashboard, schedule, availability, patients, revenue (role: doctor).
import { Router } from 'express';
import { get, all, run, tx, notify } from '../db.js';
import { asyncH, fail, validate, validators, algiersNow, addDays } from '../lib.js';
import { requireAuth, requireRole } from '../middleware.js';
import { assertSlotBookable } from '../availability.js';

const router = Router();
router.use(requireAuth, requireRole('doctor'));

const ACTIVE = "('pending','confirmed','reschedule_requested')";

function apptShape(r, viewer = 'doctor') {
  const base = {
    id: r.id,
    startTime: r.start_time,
    endTime: r.end_time,
    status: r.status,
    type: r.type,
    reason: r.reason,
    notes: r.notes,
    price: r.price,
    paymentMethod: r.payment_method,
    paymentStatus: r.payment_status,
    requestedStartTime: r.requested_start_time,
    createdAt: r.created_at,
  };
  if (viewer === 'doctor') {
    return {
      ...base,
      patient: { id: r.patient_id, firstName: r.p_first, lastName: r.p_last, phone: r.p_phone, wilaya: r.p_wilaya },
    };
  }
  return {
    ...base,
    doctor: { id: r.doctor_id, firstName: r.d_first, lastName: r.d_last, specialty: r.specialty },
  };
}

const DOCTOR_APPTS = `
  SELECT a.*,
         u.first_name AS p_first, u.last_name AS p_last, u.phone AS p_phone, u.wilaya AS p_wilaya,
         d.first_name AS d_first, d.last_name AS d_last, p.specialty
  FROM appointments a
  JOIN users u ON u.id = a.patient_id
  JOIN users d ON d.id = a.doctor_id
  JOIN doctor_profiles p ON p.user_id = a.doctor_id`;

/* ── GET /api/doctor/stats ──────────────────────────────────────────────── */
router.get(
  '/stats',
  asyncH(async (req, res) => {
    const id = req.user.id;
    const now = algiersNow();
    const today = now.date;
    const monthStart = today.slice(0, 7) + '-01';

    const todayCount = get(
      `SELECT COUNT(*) AS c FROM appointments WHERE doctor_id = ? AND substr(start_time,1,10) = ? AND status IN ${ACTIVE}`,
      id,
      today,
    ).c;
    const pendingCount = get(`SELECT COUNT(*) AS c FROM appointments WHERE doctor_id = ? AND status = 'pending'`, id).c;
    const upcomingCount = get(
      `SELECT COUNT(*) AS c FROM appointments WHERE doctor_id = ? AND status IN ${ACTIVE} AND start_time >= ?`,
      id,
      now.datetime,
    ).c;
    const patientsCount = get(
      `SELECT COUNT(DISTINCT patient_id) AS c FROM appointments WHERE doctor_id = ?`,
      id,
    ).c;
    const monthRevenue = get(
      `SELECT COALESCE(SUM(price),0) AS s, COUNT(*) AS c FROM appointments
       WHERE doctor_id = ? AND status = 'completed' AND start_time >= ?`,
      id,
      monthStart,
    );
    const completedTotal = get(`SELECT COUNT(*) AS c FROM appointments WHERE doctor_id = ? AND status = 'completed'`, id).c;

    // Next 7 days load for the mini chart
    const load = [];
    for (let i = 0; i < 7; i++) {
      const d = addDays(today, i);
      const c = get(
        `SELECT COUNT(*) AS c FROM appointments WHERE doctor_id = ? AND substr(start_time,1,10) = ? AND status IN ${ACTIVE}`,
        id,
        d,
      ).c;
      load.push({ date: d, count: c });
    }

    const upcoming = all(
      `${DOCTOR_APPTS} WHERE a.doctor_id = ? AND a.status IN ${ACTIVE} AND a.start_time >= ? ORDER BY a.start_time ASC LIMIT 5`,
      id,
      now.datetime,
    ).map((r) => apptShape(r));

    res.json({
      todayCount,
      pendingCount,
      upcomingCount,
      patientsCount,
      monthRevenue: monthRevenue.s,
      monthCompleted: monthRevenue.c,
      completedTotal,
      load,
      upcoming,
    });
  }),
);

/* ── GET /api/doctor/appointments?from&to&status ────────────────────────── */
router.get(
  '/appointments',
  asyncH(async (req, res) => {
    const from = (req.query.from || '').toString();
    const to = (req.query.to || '').toString();
    const status = (req.query.status || '').toString();
    const params = [req.user.id];
    let cond = 'a.doctor_id = ?';
    if (from) {
      cond += ' AND a.start_time >= ?';
      params.push(from.length === 10 ? from + 'T00:00' : from);
    }
    if (to) {
      cond += ' AND a.start_time <= ?';
      params.push(to.length === 10 ? to + 'T23:59' : to);
    }
    if (status && status !== 'all') {
      cond += ' AND a.status = ?';
      params.push(status);
    }
    const rows = all(`${DOCTOR_APPTS} WHERE ${cond} ORDER BY a.start_time ASC LIMIT 500`, ...params);
    res.json({ items: rows.map((r) => apptShape(r)) });
  }),
);

/* ── PATCH /api/doctor/appointments/:id/status ──────────────────────────── */
const TRANSITIONS = {
  pending: ['confirmed', 'rejected', 'cancelled'],
  reschedule_requested: ['confirmed', 'cancelled', 'rejected'],
  confirmed: ['completed', 'cancelled'],
};
router.patch(
  '/appointments/:id/status',
  asyncH(async (req, res) => {
    const next = (req.body?.status || '').toString();
    const row = get('SELECT * FROM appointments WHERE id = ? AND doctor_id = ?', Number(req.params.id), req.user.id);
    if (!row) throw fail(404, 'NOT_FOUND', 'Appointment not found.');
    const allowed = TRANSITIONS[row.status] || [];
    if (!allowed.includes(next)) {
      throw fail(409, 'INVALID_TRANSITION', `Cannot change appointment from "${row.status}" to "${next}".`);
    }
    if (next === 'rejected' && row.status !== 'pending') {
      throw fail(409, 'INVALID_TRANSITION', 'Only pending requests can be rejected.');
    }
    tx(() => {
      run(
        "UPDATE appointments SET status = ?, requested_start_time = CASE WHEN ? = 'confirmed' THEN NULL ELSE requested_start_time END, updated_at = datetime('now') WHERE id = ?",
        next,
        next,
        row.id,
      );
      const map = {
        confirmed: 'appointment_confirmed',
        rejected: 'appointment_rejected',
        cancelled: 'appointment_cancelled_by_doctor',
        completed: 'appointment_completed',
      };
      notify(row.patient_id, map[next], { startTime: row.start_time, doctorName: `${row.d_first} ${row.d_last}` }, '/patient/appointments');
    });
    const updated = get(`${DOCTOR_APPTS} WHERE a.id = ?`, row.id);
    res.json({ appointment: apptShape(updated) });
  }),
);

/* ── PATCH /api/doctor/appointments/:id/reschedule — approve/decline ────── */
router.patch(
  '/appointments/:id/reschedule',
  asyncH(async (req, res) => {
    const action = (req.body?.action || '').toString();
    const row = get('SELECT * FROM appointments WHERE id = ? AND doctor_id = ?', Number(req.params.id), req.user.id);
    if (!row) throw fail(404, 'NOT_FOUND', 'Appointment not found.');
    if (row.status !== 'reschedule_requested' || !row.requested_start_time) {
      throw fail(409, 'INVALID_STATE', 'No pending reschedule request for this appointment.');
    }
    if (action === 'approve') {
      tx(() => {
        const { startIso, endIso } = assertSlotBookable(req.user.id, row.requested_start_time, { excludeAppointmentId: row.id });
        run(
          "UPDATE appointments SET start_time = ?, end_time = ?, status = 'confirmed', requested_start_time = NULL, updated_at = datetime('now') WHERE id = ?",
          startIso,
          endIso,
          row.id,
        );
        notify(row.patient_id, 'reschedule_approved', { startTime: startIso }, '/patient/appointments');
      });
    } else if (action === 'decline') {
      tx(() => {
        run(
          "UPDATE appointments SET status = 'confirmed', requested_start_time = NULL, updated_at = datetime('now') WHERE id = ?",
          row.id,
        );
        notify(row.patient_id, 'reschedule_declined', { startTime: row.start_time }, '/patient/appointments');
      });
    } else {
      throw fail(400, 'VALIDATION', 'action must be "approve" or "decline".');
    }
    const updated = get(`${DOCTOR_APPTS} WHERE a.id = ?`, row.id);
    res.json({ appointment: apptShape(updated) });
  }),
);

/* ── GET /api/doctor/patients ───────────────────────────────────────────── */
router.get(
  '/patients',
  asyncH(async (req, res) => {
    const rows = all(
      `SELECT u.id, u.first_name, u.last_name, u.phone, u.wilaya, u.commune, u.created_at,
              COUNT(a.id) AS visits,
              SUM(CASE WHEN a.status = 'completed' THEN 1 ELSE 0 END) AS completed,
              MAX(a.start_time) AS last_visit
       FROM appointments a JOIN users u ON u.id = a.patient_id
       WHERE a.doctor_id = ?
       GROUP BY u.id
       ORDER BY last_visit DESC`,
      req.user.id,
    );
    res.json({
      items: rows.map((r) => ({
        id: r.id,
        firstName: r.first_name,
        lastName: r.last_name,
        phone: r.phone,
        wilaya: r.wilaya,
        commune: r.commune,
        visits: r.visits,
        completed: r.completed || 0,
        lastVisit: r.last_visit,
      })),
    });
  }),
);

/* ── GET /api/doctor/patients/:id — only for own patients ──────────────── */
router.get(
  '/patients/:id',
  asyncH(async (req, res) => {
    const patientId = Number(req.params.id);
    const patient = get(
      'SELECT id, first_name, last_name, phone, wilaya, commune, created_at FROM users WHERE id = ? AND role = ?',
      patientId,
      'patient',
    );
    if (!patient) throw fail(404, 'NOT_FOUND', 'Patient not found.');
    const visits = get(
      'SELECT COUNT(*) AS c FROM appointments WHERE doctor_id = ? AND patient_id = ?',
      req.user.id,
      patientId,
    ).c;
    if (!visits) throw fail(403, 'FORBIDDEN', 'This patient has no appointments with you.');
    const appointments = all(
      `${DOCTOR_APPTS} WHERE a.doctor_id = ? AND a.patient_id = ? ORDER BY a.start_time DESC LIMIT 100`,
      req.user.id,
      patientId,
    ).map((r) => apptShape(r));
    const reviews = all(
      'SELECT rating, comment, created_at FROM reviews WHERE doctor_id = ? AND patient_id = ? ORDER BY created_at DESC',
      req.user.id,
      patientId,
    );
    res.json({
      patient: {
        id: patient.id,
        firstName: patient.first_name,
        lastName: patient.last_name,
        phone: patient.phone,
        wilaya: patient.wilaya,
        commune: patient.commune,
        since: patient.created_at,
      },
      appointments,
      reviews,
    });
  }),
);

/* ── Availability: GET / PUT working hours, time-off ────────────────────── */
router.get('/availability', (req, res) => {
  const hours = all('SELECT id, weekday, start_time, end_time, slot_minutes FROM working_hours WHERE doctor_id = ? ORDER BY weekday', req.user.id);
  const timeOff = all('SELECT id, date, reason FROM time_off WHERE doctor_id = ? AND date >= ? ORDER BY date LIMIT 120', req.user.id, algiersNow().date);
  const profile = get('SELECT accepts_cash, accepts_baridimob FROM doctor_profiles WHERE user_id = ?', req.user.id);
  res.json({
    hours: hours.map((h) => ({ id: h.id, weekday: h.weekday, start: h.start_time, end: h.end_time, slotMinutes: h.slot_minutes })),
    timeOff,
    acceptsCash: !!profile.accepts_cash,
    acceptsBaridiMob: !!profile.accepts_baridimob,
  });
});

router.put(
  '/availability',
  asyncH(async (req, res) => {
    const hours = req.body?.hours;
    if (!Array.isArray(hours) || hours.length > 7) throw fail(400, 'VALIDATION', 'hours must be an array of up to 7 entries.');
    for (const h of hours) {
      if (!validators.int(Number(h.weekday), 0, 6)) throw fail(400, 'VALIDATION', 'Invalid weekday.');
      if (h.off) continue;
      if (typeof h.start !== 'string' || typeof h.end !== 'string') throw fail(400, 'VALIDATION', 'Invalid hours.');
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(h.start) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(h.end)) {
        throw fail(400, 'VALIDATION', 'Times must be HH:MM.');
      }
      if (h.start >= h.end) throw fail(400, 'VALIDATION', 'Start time must be before end time.');
      const slot = Number(h.slotMinutes || 30);
      if (!validators.int(slot, 10, 120)) throw fail(400, 'VALIDATION', 'Slot length must be 10–120 minutes.');
    }
    const accepts = {};
    if (req.body.acceptsCash !== undefined) accepts.cash = !!req.body.acceptsCash;
    if (req.body.acceptsBaridiMob !== undefined) accepts.baridimob = !!req.body.acceptsBaridiMob;

    tx(() => {
      for (const h of hours) {
        if (h.off) {
          run('DELETE FROM working_hours WHERE doctor_id = ? AND weekday = ?', req.user.id, Number(h.weekday));
        } else {
          run(
            `INSERT INTO working_hours (doctor_id, weekday, start_time, end_time, slot_minutes)
             VALUES (?,?,?,?,?)
             ON CONFLICT(doctor_id, weekday) DO UPDATE SET start_time = excluded.start_time, end_time = excluded.end_time, slot_minutes = excluded.slot_minutes`,
            req.user.id,
            Number(h.weekday),
            h.start,
            h.end,
            Number(h.slotMinutes || 30),
          );
        }
      }
      if (accepts.cash !== undefined || accepts.baridimob !== undefined) {
        run(
          `UPDATE doctor_profiles SET accepts_cash = COALESCE(?, accepts_cash), accepts_baridimob = COALESCE(?, accepts_baridimob) WHERE user_id = ?`,
          accepts.cash === undefined ? null : accepts.cash ? 1 : 0,
          accepts.baridimob === undefined ? null : accepts.baridimob ? 1 : 0,
          req.user.id,
        );
      }
    });
    const hoursOut = all('SELECT id, weekday, start_time, end_time, slot_minutes FROM working_hours WHERE doctor_id = ? ORDER BY weekday', req.user.id);
    res.json({ hours: hoursOut.map((h) => ({ id: h.id, weekday: h.weekday, start: h.start_time, end: h.end_time, slotMinutes: h.slot_minutes })) });
  }),
);

router.post(
  '/time-off',
  asyncH(async (req, res) => {
    const body = validate(req.body, {
      date: [(s) => /^\d{4}-\d{2}-\d{2}$/.test(s), 'Invalid date.'],
      reason: [(s) => typeof s !== 'string' || s.length <= 200, 'Reason too long.', true],
    });
    if (body.date < algiersNow().date) throw fail(400, 'PAST', 'Cannot add time off in the past.');
    try {
      run('INSERT INTO time_off (doctor_id, date, reason) VALUES (?,?,?)', req.user.id, body.date, body.reason || '');
    } catch (e) {
      if (String(e.message).includes('UNIQUE')) throw fail(409, 'EXISTS', 'Time off already recorded for that date.');
      throw e;
    }
    res.status(201).json({ ok: true });
  }),
);

router.delete('/time-off/:id', (req, res) => {
  run('DELETE FROM time_off WHERE id = ? AND doctor_id = ?', Number(req.params.id), req.user.id);
  res.json({ ok: true });
});

/* ── GET /api/doctor/revenue?months=6 ───────────────────────────────────── */
router.get(
  '/revenue',
  asyncH(async (req, res) => {
    const months = Math.min(12, Math.max(3, Number(req.query.months) || 6));
    const now = algiersNow();
    const series = [];
    for (let i = months - 1; i >= 0; i--) {
      const d = new Date(Date.parse(now.date + '-01T00:00:00Z'));
      d.setUTCMonth(d.getUTCMonth() - i);
      const key = d.toISOString().slice(0, 7);
      const r = get(
        `SELECT COALESCE(SUM(price),0) AS revenue, COUNT(*) AS count FROM appointments
         WHERE doctor_id = ? AND status = 'completed' AND substr(start_time,1,7) = ?`,
        req.user.id,
        key,
      );
      series.push({ month: key, revenue: r.revenue, count: r.count });
    }
    const byMethod = all(
      `SELECT payment_method, COUNT(*) AS c, COALESCE(SUM(price),0) AS s FROM appointments
       WHERE doctor_id = ? AND status = 'completed' GROUP BY payment_method`,
      req.user.id,
    );
    const pendingPayments = get(
      `SELECT COUNT(*) AS c FROM appointments WHERE doctor_id = ? AND status = 'completed' AND payment_status = 'unpaid'`,
      req.user.id,
    ).c;
    res.json({
      series,
      byMethod: byMethod.map((r) => ({ method: r.payment_method, count: r.c, total: r.s })),
      pendingPayments,
      currency: 'DZD',
    });
  }),
);

/* ── PUT /api/doctor/profile — doctor self-service fields ───────────────── */
router.put(
  '/profile',
  asyncH(async (req, res) => {
    const body = validate(req.body, {
      specialty: [(s) => typeof s === 'string' && s.length >= 3 && s.length <= 80, 'Specialty is required.', true],
      bio: [(s) => typeof s !== 'string' || s.length <= 2000, 'Bio too long.', true],
      degree: [(s) => typeof s !== 'string' || s.length <= 120, 'Invalid degree.', true],
      yearsExperience: [(n) => validators.int(Number(n), 0, 60), 'Experience must be 0–60 years.', true],
      clinicName: [(s) => typeof s !== 'string' || s.length <= 120, 'Invalid clinic name.', true],
      address: [(s) => typeof s !== 'string' || s.length <= 200, 'Invalid address.', true],
      price: [(n) => validators.int(Number(n), 0, 100000), 'Invalid fee.', true],
      whatsapp: [(s) => s === null || s === '' || validators.phoneDZ(s), 'Invalid WhatsApp number.', true],
      languages: [(s) => Array.isArray(s) && s.length > 0 && s.every((x) => ['fr', 'ar', 'en'].includes(x)), 'Invalid languages.', true],
      consultationTypes: [(s) => Array.isArray(s) && s.length > 0, 'Invalid consultation types.', true],
    });
    const map = {
      specialty: 'specialty',
      bio: 'bio',
      degree: 'degree',
      yearsExperience: 'years_experience',
      clinicName: 'clinic_name',
      address: 'address',
      price: 'price',
      languages: 'languages',
      consultationTypes: 'consultation_types',
    };
    const sets = [];
    const params = [];
    for (const [k, col] of Object.entries(map)) {
      if (body[k] === undefined) continue;
      sets.push(`${col} = ?`);
      params.push(typeof body[k] === 'object' ? JSON.stringify(body[k]) : body[k]);
    }
    if (body.whatsapp !== undefined) {
      sets.push('whatsapp = ?');
      params.push(body.whatsapp || null);
    }
    if (sets.length) {
      run(`UPDATE doctor_profiles SET ${sets.join(', ')} WHERE user_id = ?`, ...params, req.user.id);
    }
    const doctor = get('SELECT * FROM doctor_profiles WHERE user_id = ?', req.user.id);
    res.json({ doctor });
  }),
);

export default router;
