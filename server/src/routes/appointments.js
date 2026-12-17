// /api/appointments — booking, patient list, cancel & reschedule requests.
import { Router } from 'express';
import { get, all, run, tx, notify } from '../db.js';
import { asyncH, fail, validate, validators, algiersNow, rateLimit } from '../lib.js';
import { requireAuth, requireRole, assertAppointmentAccess } from '../middleware.js';
import { assertSlotBookable, assertNoPatientOverlap } from '../availability.js';
import { assertWithinBookingWindow } from '../booking-window.js';

const router = Router();
const ACTIVE = "('pending','confirmed','reschedule_requested')";

const APPT_SELECT = `
  SELECT a.*,
         d.first_name AS d_first, d.last_name AS d_last, d.wilaya AS d_wilaya, d.commune AS d_commune,
         p.specialty, p.clinic_name, p.price AS doctor_price, p.whatsapp AS d_whatsapp,
         u.first_name AS p_first, u.last_name AS p_last, u.phone AS p_phone, u.wilaya AS p_wilaya
  FROM appointments a
  JOIN users d ON d.id = a.doctor_id
  JOIN users u ON u.id = a.patient_id
  JOIN doctor_profiles p ON p.user_id = a.doctor_id`;

function shape(row, viewer) {
  const base = {
    id: row.id,
    doctorId: row.doctor_id,
    patientId: row.patient_id,
    startTime: row.start_time,
    endTime: row.end_time,
    status: row.status,
    type: row.type,
    reason: row.reason,
    notes: row.notes,
    price: row.price,
    paymentMethod: row.payment_method,
    paymentStatus: row.payment_status,
    requestedStartTime: row.requested_start_time,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
  if (viewer === 'patient') {
    return {
      ...base,
      doctor: {
        id: row.doctor_id,
        firstName: row.d_first,
        lastName: row.d_last,
        specialty: row.specialty,
        clinicName: row.clinic_name,
        wilaya: row.d_wilaya,
        commune: row.d_commune,
        whatsapp: row.d_whatsapp,
      },
    };
  }
  // doctor / admin view
  return {
    ...base,
    doctor: { id: row.doctor_id, firstName: row.d_first, lastName: row.d_last, specialty: row.specialty },
    patient: {
      id: row.patient_id,
      firstName: row.p_first,
      lastName: row.p_last,
      phone: row.p_phone,
      wilaya: row.p_wilaya,
    },
  };
}

/* ── POST /api/appointments — create a booking ──────────────────────────── */
router.post(
  '/',
  requireAuth,
  requireRole('patient'),
  rateLimit({ windowMs: 60_000, max: 20 }),
  asyncH(async (req, res) => {
    const body = validate(req.body, {
      doctorId: [(n) => validators.int(Number(n), 1, 1e9), 'Please choose a doctor.'],
      startTime: [(s) => typeof s === 'string', 'Please choose a date and time.'],
      reason: [(s) => typeof s !== 'string' || s.length <= 1000, 'Reason is too long.', true],
      type: [(s) => ['consultation', 'follow_up', 'emergency'].includes(s), 'Invalid appointment type.', true],
      paymentMethod: [(s) => ['cash', 'baridimob'].includes(s), 'Invalid payment method.', true],
    });
    const doctorId = Number(body.doctorId);
    const doctor = get(
      `SELECT u.id, p.verified, p.price, p.accepts_baridimob, p.accepts_cash, p.clinic_name, p.specialty
       FROM users u JOIN doctor_profiles p ON p.user_id = u.id
       WHERE u.id = ? AND u.role = 'doctor' AND u.status = 'active'`,
      doctorId,
    );
    if (!doctor) throw fail(404, 'NOT_FOUND', 'Doctor not found.');
    if (!doctor.verified) throw fail(403, 'NOT_VERIFIED', 'This doctor is not verified yet.');

    const paymentMethod = body.paymentMethod || 'cash';
    if (paymentMethod === 'baridimob' && !doctor.accepts_baridimob) {
      throw fail(400, 'PAYMENT_UNAVAILABLE', 'This doctor does not accept BaridiMob yet.');
    }

    const created = tx(() => {
      assertWithinBookingWindow(body.startTime);
      const { startIso, endIso } = assertSlotBookable(doctorId, body.startTime);
      assertNoPatientOverlap(req.user.id, startIso, endIso);
      const r = run(
        `INSERT INTO appointments (doctor_id, patient_id, start_time, end_time, status, reason, type, payment_method, price)
         VALUES (?,?,?,?, 'pending', ?,?,?,?)`,
        doctorId,
        req.user.id,
        startIso,
        endIso,
        body.reason || '',
        body.type || 'consultation',
        paymentMethod,
        doctor.price,
      );
      const patient = get('SELECT first_name, last_name FROM users WHERE id = ?', req.user.id);
      notify(doctorId, 'appointment_requested', {
        patientName: `${patient.first_name} ${patient.last_name}`,
        startTime: startIso,
      }, '/doctor/appointments');
      return get('SELECT * FROM appointments WHERE id = ?', Number(r.lastInsertRowid));
    });
    res.status(201).json({ appointment: shape(get(APPT_SELECT + ' WHERE a.id = ?', created.id), 'patient') });
  }),
);

/* ── GET /api/appointments/mine — patient list ──────────────────────────── */
router.get(
  '/mine',
  requireAuth,
  requireRole('patient'),
  asyncH(async (req, res) => {
    const now = algiersNow().datetime;
    const filter = (req.query.filter || 'upcoming').toString();
    let cond = '';
    const params = [req.user.id];
    if (filter === 'upcoming') {
      cond = `a.status IN ${ACTIVE} AND a.start_time >= ?`;
      params.push(now);
    } else if (filter === 'past') {
      cond = `(a.start_time < ? OR a.status IN ('completed','cancelled','rejected'))`;
      params.push(now);
    }
    // filter === 'all' → no extra condition
    const order = filter === 'past' ? 'DESC' : 'ASC';
    const rows = all(
      `${APPT_SELECT} WHERE a.patient_id = ? ${cond ? 'AND ' + cond : ''} ORDER BY a.start_time ${order} LIMIT 200`,
      ...params,
    );
    res.json({ items: rows.map((r) => shape(r, 'patient')) });
  }),
);

/* ── GET /api/appointments/:id ──────────────────────────────────────────── */
router.get(
  '/:id',
  requireAuth,
  asyncH(async (req, res) => {
    const row = get(APPT_SELECT + ' WHERE a.id = ?', Number(req.params.id));
    assertAppointmentAccess(req, row);
    res.json({ appointment: shape(row, req.user.role === 'patient' ? 'patient' : 'doctor') });
  }),
);

/* ── POST /api/appointments/:id/cancel — patient cancels ────────────────── */
router.post(
  '/:id/cancel',
  requireAuth,
  asyncH(async (req, res) => {
    const row = get(APPT_SELECT + ' WHERE a.id = ?', Number(req.params.id));
    assertAppointmentAccess(req, row);
    const isPatient = row.patient_id === req.user.id;
    if (!isPatient && req.user.role !== 'admin') throw fail(403, 'FORBIDDEN', 'Only the patient can cancel this appointment.');
    if (!['pending', 'confirmed', 'reschedule_requested'].includes(row.status)) {
      throw fail(409, 'INVALID_STATE', 'This appointment can no longer be cancelled.');
    }
    if (row.start_time <= algiersNow().datetime) {
      throw fail(409, 'PAST', 'This appointment has already started.');
    }
    const reason = typeof req.body?.reason === 'string' ? req.body.reason.slice(0, 500) : '';
    tx(() => {
      run("UPDATE appointments SET status = 'cancelled', notes = CASE WHEN ? != '' THEN ? ELSE notes END, updated_at = datetime('now') WHERE id = ?", reason, reason, row.id);
      notify(row.doctor_id, 'appointment_cancelled', { patientName: `${row.p_first} ${row.p_last}`, startTime: row.start_time }, '/doctor');
    });
    res.json({ ok: true });
  }),
);

/* ── POST /api/appointments/:id/reschedule — patient requests a new time ── */
router.post(
  '/:id/reschedule',
  requireAuth,
  requireRole('patient'),
  asyncH(async (req, res) => {
    const body = validate(req.body, { startTime: [(s) => typeof s === 'string', 'Please choose a new time.'] });
    const row = get(APPT_SELECT + ' WHERE a.id = ?', Number(req.params.id));
    assertAppointmentAccess(req, row);
    if (row.patient_id !== req.user.id) throw fail(403, 'FORBIDDEN', 'Not your appointment.');
    if (!['pending', 'confirmed'].includes(row.status)) {
      throw fail(409, 'INVALID_STATE', 'This appointment cannot be rescheduled.');
    }
    if (row.start_time <= algiersNow().datetime) throw fail(409, 'PAST', 'This appointment has already started.');

    tx(() => {
      // Validate the proposed slot without occupying it yet.
      assertWithinBookingWindow(body.startTime);
      const { endIso } = assertSlotBookable(row.doctor_id, body.startTime, { excludeAppointmentId: row.id });
      assertNoPatientOverlap(req.user.id, body.startTime, endIso, { excludeAppointmentId: row.id });
      run(
        "UPDATE appointments SET status = 'reschedule_requested', requested_start_time = ?, updated_at = datetime('now') WHERE id = ?",
        body.startTime,
        row.id,
      );
      notify(row.doctor_id, 'reschedule_requested', {
        patientName: `${row.p_first} ${row.p_last}`,
        oldTime: row.start_time,
        newTime: body.startTime,
      }, '/doctor/appointments');
    });
    res.json({ ok: true });
  }),
);

export default router;
