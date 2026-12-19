// Availability engine: weekly working hours + time-off − taken slots − past times.
// All times are wall-clock in Africa/Algiers (stored as 'YYYY-MM-DDTHH:MM').
import { all, get } from './db.js';
import * as lib from './lib.js';
import { algiersNow, weekdayOf, isValidDate } from './lib.js';

const ACTIVE = ['pending', 'confirmed', 'reschedule_requested'];

export function slotsForDate(doctorId, date, { includeTaken = true } = {}) {
  if (!isValidDate(date)) return [];
  const wh = get('SELECT * FROM working_hours WHERE doctor_id = ? AND weekday = ?', doctorId, weekdayOf(date));
  if (!wh) return [];
  const off = get('SELECT * FROM time_off WHERE doctor_id = ? AND date = ?', doctorId, date);
  if (off) return [];

  const taken = new Set(
    all(
      `SELECT start_time FROM appointments
       WHERE doctor_id = ? AND substr(start_time,1,10) = ?
         AND status IN ('pending','confirmed','reschedule_requested')`,
      doctorId,
      date,
    ).map((r) => r.start_time),
  );

  const now = algiersNow().minute; // 'YYYY-MM-DDTHH:MM'
  const step = Math.max(10, wh.slot_minutes || 30);
  const [sh, sm] = wh.start_time.split(':').map(Number);
  const [eh, em] = wh.end_time.split(':').map(Number);
  const slots = [];
  let cur = sh * 60 + sm;
  const end = eh * 60 + em;
  while (cur + step <= end) {
    const startH = String(Math.floor(cur / 60)).padStart(2, '0');
    const startM = String(cur % 60).padStart(2, '0');
    const e = cur + step;
    const endH = String(Math.floor(e / 60)).padStart(2, '0');
    const endM = String(e % 60).padStart(2, '0');
    const startIso = `${date}T${startH}:${startM}`;
    const isTaken = taken.has(startIso);
    const isPast = startIso <= now;
    slots.push({
      start: `${startH}:${startM}`,
      end: `${endH}:${endM}`,
      startIso,
      endIso: `${date}T${endH}:${endM}`,
      available: !isTaken && !isPast,
      taken: isTaken,
      past: isPast,
    });
    cur = e;
  }
  if (!includeTaken) return slots.filter((s) => s.available);
  return slots;
}

/** Bookable slots for a date range (used by "next available" badges). */
export function availabilitySummary(doctorId, fromDate, days = 14) {
  const out = [];
  const now = algiersNow();
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.parse(fromDate + 'T00:00:00Z') + i * 86400000).toISOString().slice(0, 10);
    if (d < now.date) continue;
    const slots = slotsForDate(doctorId, d, { includeTaken: true }).filter((s) => s.available);
    out.push({ date: d, count: slots.length, first: slots[0]?.start ?? null });
    if (out.length >= 7 && out.some((x) => x.count > 0)) break;
  }
  return out;
}

/**
 * Full validation of a requested start time for a doctor.
 * Returns { startIso, endIso } or throws ApiError (400/404/409).
 */
export function assertSlotBookable(doctorId, startIso, { excludeAppointmentId = null } = {}) {
  const { fail, isValidDate, isValidTime, algiersNow } = lib;
  if (typeof startIso !== 'string' || !/^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/.test(startIso)) {
    throw fail(400, 'INVALID_SLOT', 'Invalid appointment start time.');
  }
  const date = startIso.slice(0, 10);
  const time = startIso.slice(11, 16);
  if (!isValidDate(date) || !isValidTime(time)) throw fail(400, 'INVALID_SLOT', 'Invalid appointment start time.');

  const now = algiersNow();
  if (startIso <= now.minute) throw fail(400, 'PAST_SLOT', 'Cannot book a slot in the past.');

  const slots = slotsForDate(doctorId, date, { includeTaken: true });
  const slot = slots.find((s) => s.start === time);
  if (!slot) throw fail(400, 'OUT_OF_HOURS', 'The doctor is not available at that time.');
  if (slot.past) throw fail(400, 'PAST_SLOT', 'Cannot book a slot in the past.');
  if (slot.taken) throw fail(409, 'SLOT_TAKEN', 'That slot was just booked by someone else.');

  const conflict = get(
    `SELECT id FROM appointments
      WHERE doctor_id = ? AND start_time = ? AND status IN ('pending','confirmed','reschedule_requested')
        AND (? IS NULL OR id != ?)`,
    doctorId,
    startIso,
    excludeAppointmentId,
    excludeAppointmentId,
  );
  if (conflict) throw fail(409, 'SLOT_TAKEN', 'That slot was just booked by someone else.');
  return { startIso, endIso: slot.endIso };
}

export function assertNoPatientOverlap(patientId, startIso, endIso, { excludeAppointmentId = null } = {}) {
  const { fail } = lib;
  const clash = get(
    `SELECT id, start_time FROM appointments
      WHERE patient_id = ? AND status IN ('pending','confirmed','reschedule_requested')
        AND start_time < ? AND end_time > ?
        AND (? IS NULL OR id != ?)`,
    patientId,
    endIso,
    startIso,
    excludeAppointmentId,
    excludeAppointmentId,
  );
  if (clash) throw fail(409, 'PATIENT_CONFLICT', 'You already have an appointment that overlaps this time.');
}
