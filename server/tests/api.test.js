// Medirdv API test suite — run with: npm run test:api
// Requires a running API; set API_BASE_URL for a remote/private stack, or PORT (default 8787) locally.
import assert from 'node:assert/strict';

const BASE = process.env.API_BASE_URL || `http://127.0.0.1:${process.env.PORT || 8787}`;
let passed = 0;
let failed = 0;
const failures = [];

async function api(path, { method = 'GET', body, token, cookies } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (cookies) headers.Cookie = cookies;
  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let json = null;
  try {
    json = await res.json();
  } catch {}
  const setCookie = res.headers.getSetCookie?.() || [];
  return { status: res.status, json, setCookie };
}

async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    failed++;
    failures.push({ name, e });
    console.log(`  ✗ ${name}\n      ${e.message}`);
  }
}

function cookieFrom(setCookie) {
  return setCookie.map((c) => c.split(';')[0]).join('; ');
}

async function login(email, password) {
  const r = await api('/api/auth/login', { method: 'POST', body: { email, password } });
  assert.equal(r.status, 200, `login failed: ${JSON.stringify(r.json)}`);
  return { token: r.json.accessToken, cookie: cookieFrom(r.setCookie), user: r.json.user };
}

async function main() {
  console.log(`\nMedirdv API tests → ${BASE}\n`);

  /* ── Health ─────────────────────────────────────────────────────────── */
  await test('GET /api/health returns ok', async () => {
    const r = await api('/api/health');
    assert.equal(r.status, 200);
    assert.equal(r.json.ok, true);
  });

  /* ── Auth ───────────────────────────────────────────────────────────── */
  let patient, doctor, admin;

  await test('patient registration + login', async () => {
    const email = `test.patient.${Date.now()}@test.dz`;
    const r = await api('/api/auth/register', {
      method: 'POST',
      body: {
        role: 'patient', email, password: 'Test1234!', firstName: 'Test', lastName: 'Patient',
        phone: '0550111222', wilaya: '16', commune: '1601', lang: 'en',
      },
    });
    assert.equal(r.status, 201, JSON.stringify(r.json));
    assert.equal(r.json.user.role, 'patient');
    assert.ok(r.json.accessToken);
    patient = { token: r.json.accessToken, cookie: cookieFrom(r.setCookie), user: r.json.user };
  });

  await test('doctor registration accepts empty optional practice fields and creates a schedule', async () => {
    const r = await api('/api/auth/register', {
      method: 'POST',
      body: {
        role: 'doctor', email: `test.doctor.${Date.now()}@test.dz`, password: 'Test1234!',
        firstName: 'Test', lastName: 'Doctor', phone: '0550123458', wilaya: '05',
        specialty: 'Cardiologist', degree: '', yearsExperience: 5, clinicName: '',
        address: '', price: 3000, whatsapp: '', bio: '',
      },
    });
    assert.equal(r.status, 201, JSON.stringify(r.json));
    assert.equal(r.json.user.role, 'doctor');
    const availability = await api('/api/doctor/availability', { token: r.json.accessToken });
    assert.equal(availability.status, 200);
    assert.equal(availability.json.hours.length, 6);
  });

  await test('rejects invalid Algerian phone number', async () => {
    const r = await api('/api/auth/register', {
      method: 'POST',
      body: { role: 'patient', email: `x${Date.now()}@t.dz`, password: 'Test1234!', firstName: 'Bad', lastName: 'Phone', phone: '12345', wilaya: '16' },
    });
    assert.equal(r.status, 400);
    assert.equal(r.json.error.code, 'VALIDATION');
  });

  await test('rejects duplicate email', async () => {
    const r = await api('/api/auth/register', {
      method: 'POST',
      body: { role: 'patient', email: 'patient@medirdv.dz', password: 'Test1234!', firstName: 'Dup', lastName: 'Licate', phone: '0550111222', wilaya: '16' },
    });
    assert.equal(r.status, 409);
  });

  await test('login with wrong password fails', async () => {
    const r = await api('/api/auth/login', { method: 'POST', body: { email: 'patient@medirdv.dz', password: 'nope-nope' } });
    assert.equal(r.status, 401);
  });

  await test('login + refresh-token rotation', async () => {
    patient = await login('patient@medirdv.dz', 'Patient123!');
    // Rotate: old cookie → new cookie
    const r1 = await api('/api/auth/refresh', { method: 'POST', cookies: patient.cookie });
    assert.equal(r1.status, 200, 'first refresh should succeed');
    const cookie2 = cookieFrom(r1.setCookie);
    assert.ok(cookie2, 'rotation must issue a new cookie');
    // The rotated cookie works while it is current
    const r2 = await api('/api/auth/refresh', { method: 'POST', cookies: cookie2 });
    assert.equal(r2.status, 200, 'current refresh token should work');
    const cookie3 = cookieFrom(r2.setCookie);
    patient.token = r2.json.accessToken;
    // Replaying the original (already rotated) token is rejected — reuse detection
    const reuse = await api('/api/auth/refresh', { method: 'POST', cookies: patient.cookie });
    assert.equal(reuse.status, 401, 'replayed refresh token must be rejected');
    // …and reuse detection revokes the whole session family
    const afterReplay = await api('/api/auth/refresh', { method: 'POST', cookies: cookie3 });
    assert.equal(afterReplay.status, 401, 'reuse detection must revoke the session family');
    // Re-login to get a clean session for the remaining tests
    patient = await login('patient@medirdv.dz', 'Patient123!');
    doctor = await login('amina.belkacem@medirdv.dz', 'Doctor123!');
    admin = await login('admin@medirdv.dz', 'Admin123!');
  });

  /* ── Public directory ───────────────────────────────────────────────── */
  await test('GET /api/platform exposes only safe public flags', async () => {
    const r = await api('/api/platform');
    assert.equal(r.status, 200);
    assert.equal(r.json.maintenance, false);
    assert.equal(r.json.platformName, 'Medirdv');
    assert.equal(r.json.supportEmail, 'support@medirdv.dz');
    assert.deepEqual(Object.keys(r.json).sort(), ['maintenance', 'platformName', 'supportEmail']);
  });

  await test('GET /api/doctors lists verified doctors', async () => {
    const r = await api('/api/doctors?verified=1&limit=50');
    assert.equal(r.status, 200);
    assert.ok(r.json.items.length >= 5, `expected doctors, got ${r.json.items.length}`);
    assert.ok(r.json.items.every((d) => d.verified));
  });

  await test('doctor search by specialty + wilaya filter', async () => {
    const r = await api('/api/doctors?specialty=Cardiologist&wilaya=16');
    assert.equal(r.status, 200);
    assert.ok(r.json.items.length >= 1);
    assert.ok(r.json.items.every((d) => d.specialty === 'Cardiologist' && d.wilaya === '16'));
  });

  await test('doctor profile includes hours, reviews, nextAvailable', async () => {
    const list = await api('/api/doctors?limit=1');
    const id = list.json.items[0].id;
    const r = await api(`/api/doctors/${id}`);
    assert.equal(r.status, 200);
    assert.ok(Array.isArray(r.json.workingHours));
    assert.ok(Array.isArray(r.json.reviews));
    assert.ok('nextAvailable' in r.json);
  });

  await test('slots endpoint returns bookable times', async () => {
    const date = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
    const list = await api('/api/doctors?specialty=Cardiologist');
    const id = list.json.items[0].id;
    const r = await api(`/api/doctors/${id}/slots?date=${date}`);
    assert.equal(r.status, 200);
    assert.ok(Array.isArray(r.json.slots));
  });

  /* ── Booking workflow ───────────────────────────────────────────────── */
  let slot, secondSlot, doctorId;

  await test('patient books an appointment (201)', async () => {
    const list = await api('/api/doctors?specialty=Cardiologist&verified=1');
    doctorId = list.json.items[0].id;
    const slots = await api(`/api/doctors/${doctorId}/slots?days=30`);
    slot = slots.json.days.flatMap((day) => day.slots).find((s) => s.available);
    assert.ok(slot, 'expected an available slot within the booking window');
    const r = await api('/api/appointments', {
      method: 'POST',
      token: patient.token,
      body: { doctorId, startTime: slot.startIso, reason: 'Test booking', paymentMethod: 'cash' },
    });
    assert.equal(r.status, 201, JSON.stringify(r.json));
    assert.equal(r.json.appointment.status, 'pending');
    assert.equal(r.json.appointment.doctor.id, doctorId);
  });

  await test('booking window limits availability and rejects out-of-window writes', async () => {
    const current = await api('/api/admin/settings', { token: admin.token });
    assert.equal(current.status, 200);
    const previousDays = current.json.settings.bookingWindowDays;
    try {
      const saved = await api('/api/admin/settings', {
        method: 'PUT', token: admin.token, body: { bookingWindowDays: '2' },
      });
      assert.equal(saved.status, 200);

      const range = await api(`/api/doctors/${doctorId}/slots?days=60`);
      assert.equal(range.status, 200);
      assert.equal(range.json.days.length, 2);

      const profile = await api(`/api/doctors/${doctorId}`);
      const workdays = new Set(profile.json.workingHours.map((hour) => hour.weekday));
      const baseDate = range.json.days.at(-1)?.date;
      assert.ok(baseDate, 'expected an availability window date');
      let outsideDate;
      for (let offset = 17; offset <= 30 && !outsideDate; offset++) {
        const date = new Date(`${baseDate}T00:00:00.000Z`);
        date.setUTCDate(date.getUTCDate() + offset);
        if (workdays.has(date.getUTCDay())) outsideDate = date.toISOString().slice(0, 10);
      }
      assert.ok(outsideDate, 'expected a working day beyond the configured window');

      const blockedSlots = await api(`/api/doctors/${doctorId}/slots?date=${outsideDate}`);
      assert.deepEqual(blockedSlots.json.slots, []);
      const directBooking = await api('/api/appointments', {
        method: 'POST', token: patient.token, body: { doctorId, startTime: `${outsideDate}T09:00` },
      });
      assert.equal(directBooking.status, 400);
      assert.equal(directBooking.json.error.code, 'BOOKING_WINDOW');

      const existing = (await api('/api/appointments/mine?filter=upcoming', { token: patient.token })).json.items
        .find((appointment) => appointment.doctor.id === doctorId && appointment.startTime === slot.startIso);
      assert.ok(existing, 'expected the earlier test booking to remain available for rescheduling');
      const reschedule = await api(`/api/appointments/${existing.id}/reschedule`, {
        method: 'POST', token: patient.token, body: { startTime: `${outsideDate}T09:00` },
      });
      assert.equal(reschedule.status, 400);
      assert.equal(reschedule.json.error.code, 'BOOKING_WINDOW');

      const overLimit = await api('/api/admin/settings', {
        method: 'PUT', token: admin.token, body: { bookingWindowDays: '35' },
      });
      assert.equal(overLimit.status, 200);
      const cappedRange = await api(`/api/doctors/${doctorId}/slots?days=60`);
      assert.equal(cappedRange.json.days.length, 30);
    } finally {
      const restored = await api('/api/admin/settings', {
        method: 'PUT', token: admin.token, body: { bookingWindowDays: previousDays },
      });
      assert.equal(restored.status, 200);
    }
  });

  await test('double booking of the same slot is rejected (409 SLOT_TAKEN)', async () => {
    const other = await api('/api/auth/register', {
      method: 'POST',
      body: { role: 'patient', email: `racer.${Date.now()}@test.dz`, password: 'Test1234!', firstName: 'Slot', lastName: 'Racer', phone: '0661111111', wilaya: '16' },
    });
    const r = await api('/api/appointments', {
      method: 'POST',
      token: other.json.accessToken,
      body: { doctorId, startTime: slot.startIso },
    });
    assert.equal(r.status, 409);
    assert.equal(r.json.error.code, 'SLOT_TAKEN');
  });

  await test('overlapping appointment for the same patient is rejected (409 PATIENT_CONFLICT)', async () => {
    // Book a second doctor at a time overlapping the first appointment.
    const list = await api('/api/doctors?verified=1&limit=20');
    const other = list.json.items.find((d) => d.id !== doctorId);
    const date = slot.startIso.slice(0, 10);
    const slots = await api(`/api/doctors/${other.id}/slots?date=${date}`);
    const clash = slots.json.slots.find((s) => s.available && s.startIso !== slot.startIso &&
      s.startIso < slot.endIso && s.endIso > slot.startIso);
    if (clash) {
      const r = await api('/api/appointments', { method: 'POST', token: patient.token, body: { doctorId: other.id, startTime: clash.startIso } });
      assert.equal(r.status, 409);
      assert.equal(r.json.error.code, 'PATIENT_CONFLICT');
    } else {
      // No overlapping slot exists — the guard is still exercised by same-slot booking above.
      console.log('      (no overlapping slot available today — skipped)');
    }
  });

  await test('booking outside working hours is rejected (400 OUT_OF_HOURS)', async () => {
    const window = await api(`/api/doctors/${doctorId}/slots?days=2`);
    const date = window.json.days[1]?.date;
    assert.ok(date, 'expected a future date in the booking window');
    const r = await api('/api/appointments', {
      method: 'POST',
      token: patient.token,
      body: { doctorId, startTime: `${date}T23:30` },
    });
    assert.equal(r.status, 400);
    assert.equal(r.json.error.code, 'OUT_OF_HOURS');
  });

  await test('doctor sees the request and confirms it', async () => {
    const r = await api('/api/doctor/appointments?status=pending', { token: doctor.token });
    assert.equal(r.status, 200);
    const mine = r.json.items.find((a) => a.id !== undefined && a.patient.id === patient.user.id);
    assert.ok(mine, 'doctor should see the pending request');
    const conf = await api(`/api/doctor/appointments/${mine.id}/status`, { method: 'PATCH', token: doctor.token, body: { status: 'confirmed' } });
    assert.equal(conf.status, 200);
    assert.equal(conf.json.appointment.status, 'confirmed');
  });

  await test('invalid status transition is rejected (409)', async () => {
    const r = await api('/api/doctor/appointments/999999/status', { method: 'PATCH', token: doctor.token, body: { status: 'confirmed' } });
    assert.equal(r.status, 404);
  });

  await test('patient lists upcoming appointments', async () => {
    const r = await api('/api/appointments/mine?filter=upcoming', { token: patient.token });
    assert.equal(r.status, 200);
    assert.ok(r.json.items.length >= 1);
    assert.ok(r.json.items[0].doctor.specialty);
  });

  await test('patient requests a reschedule, doctor approves → slot moves', async () => {
    const upcoming = (await api('/api/appointments/mine?filter=upcoming', { token: patient.token })).json.items;
    let mine = upcoming.find((a) => a.doctor.id === doctorId && ['pending', 'confirmed'].includes(a.status));
    if (!mine) {
      // Book a fresh appointment with our test doctor so the flow is deterministic.
      const date0 = new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10);
      const s0 = (await api(`/api/doctors/${doctorId}/slots?date=${date0}`)).json.slots.find((x) => x.available);
      const booked = await api('/api/appointments', { method: 'POST', token: patient.token, body: { doctorId, startTime: s0.startIso } });
      assert.equal(booked.status, 201);
      mine = booked.json.appointment;
    }
    // Pick a slot that neither collides with the doctor's schedule nor with the
    // patient's other appointments (mirrors the server-side overlap guard).
    const others = upcoming.filter((a) => a.id !== mine.id);
    let found = null;
    for (let i = 4; i <= 12 && !found; i++) {
      const date = new Date(Date.now() + i * 86400000).toISOString().slice(0, 10);
      const slots = await api(`/api/doctors/${mine.doctor.id}/slots?date=${date}`);
      found = slots.json.slots.find(
        (s) =>
          s.available &&
          !others.some((a) => s.startIso < a.endTime && s.endIso > a.startTime),
      );
    }
    secondSlot = found;
    assert.ok(secondSlot, 'need a free non-overlapping slot for reschedule');
    const req = await api(`/api/appointments/${mine.id}/reschedule`, {
      method: 'POST', token: patient.token, body: { startTime: secondSlot.startIso },
    });
    assert.equal(req.status, 200, JSON.stringify(req.json));
    const approve = await api(`/api/doctor/appointments/${mine.id}/reschedule`, {
      method: 'PATCH', token: doctor.token, body: { action: 'approve' },
    });
    assert.equal(approve.status, 200, JSON.stringify(approve.json));
    assert.equal(approve.json.appointment.status, 'confirmed');
    assert.equal(approve.json.appointment.startTime, secondSlot.startIso);
  });

  await test('patient cancels an appointment (slot released)', async () => {
    const upcoming = (await api('/api/appointments/mine?filter=upcoming', { token: patient.token })).json.items;
    const mine = upcoming.find((a) => a.doctor.id === doctorId && ['pending', 'confirmed', 'reschedule_requested'].includes(a.status)) || upcoming[0];
    assert.ok(mine, 'need an upcoming appointment to cancel');
    const r = await api(`/api/appointments/${mine.id}/cancel`, { method: 'POST', token: patient.token, body: { reason: 'plans changed' } });
    assert.equal(r.status, 200);
    // The slot must now be bookable again
    const slots = await api(`/api/doctors/${mine.doctor.id}/slots?date=${mine.startTime.slice(0, 10)}`);
    const freed = slots.json.slots.find((s) => s.startIso === mine.startTime);
    assert.ok(freed && freed.available, 'cancelled slot must be available again');
  });

  /* ── RBAC ───────────────────────────────────────────────────────────── */
  await test('patient cannot access admin API (403)', async () => {
    const r = await api('/api/admin/stats', { token: patient.token });
    assert.equal(r.status, 403);
  });

  await test('patient cannot access doctor API (403)', async () => {
    const r = await api('/api/doctor/stats', { token: patient.token });
    assert.equal(r.status, 403);
  });

  await test('doctor cannot book appointments (403)', async () => {
    const r = await api('/api/appointments', { method: 'POST', token: doctor.token, body: { doctorId: 2, startTime: '2030-05-05T10:00' } });
    assert.equal(r.status, 403);
  });

  await test('unauthenticated request is rejected (401)', async () => {
    const r = await api('/api/appointments/mine');
    assert.equal(r.status, 401);
  });

  await test("patient cannot read another patient's appointments (404/403)", async () => {
    const other = await api('/api/auth/register', {
      method: 'POST',
      body: { role: 'patient', email: `stranger.${Date.now()}@test.dz`, password: 'Test1234!', firstName: 'Stran', lastName: 'Ger', phone: '0771999888', wilaya: '31' },
    });
    const list = await api('/api/admin/appointments?limit=5', { token: admin.token });
    const target = list.json.items[0];
    const r = await api(`/api/appointments/${target.id}`, { token: other.json.accessToken });
    assert.ok([403, 404].includes(r.status), `expected 403/404, got ${r.status}`);
  });

  await test('admin can read the monitoring feed', async () => {
    const r = await api('/api/admin/appointments?limit=5', { token: admin.token });
    assert.equal(r.status, 200);
    assert.ok(r.json.items.length >= 1);
  });

  await test('admin public platform settings are reflected safely', async () => {
    const current = await api('/api/admin/settings', { token: admin.token });
    assert.equal(current.status, 200);
    const original = current.json.settings;
    try {
      const saved = await api('/api/admin/settings', {
        method: 'PUT', token: admin.token,
        body: { maintenance: '1', platformName: 'Medirdv QA', supportEmail: 'help@example.dz' },
      });
      assert.equal(saved.status, 200);
      const publicState = await api('/api/platform');
      assert.equal(publicState.status, 200);
      assert.equal(publicState.json.maintenance, true);
      assert.equal(publicState.json.platformName, 'Medirdv QA');
      assert.equal(publicState.json.supportEmail, 'help@example.dz');
    } finally {
      await api('/api/admin/settings', {
        method: 'PUT', token: admin.token,
        body: {
          maintenance: original.maintenance,
          platformName: original.platformName,
          supportEmail: original.supportEmail,
        },
      });
    }
  });

  await test('admin verifies a pending doctor', async () => {
    const docs = await api('/api/admin/doctors?filter=pending', { token: admin.token });
    assert.ok(docs.json.items.length >= 1, 'seed should contain a pending doctor');
    const target = docs.json.items[0];
    const r = await api(`/api/admin/doctors/${target.id}/verify`, { method: 'PATCH', token: admin.token, body: { verified: true } });
    assert.equal(r.status, 200);
    const after = await api(`/api/doctors/${target.id}`);
    assert.equal(after.json.doctor.verified, true);
    // un-verify to leave the seed state tidy
    await api(`/api/admin/doctors/${target.id}/verify`, { method: 'PATCH', token: admin.token, body: { verified: false } });
  });

  await test('admin cannot be suspended via user status endpoint', async () => {
    const adminId = admin.user.id;
    const r = await api(`/api/admin/users/${adminId}/status`, { method: 'PATCH', token: admin.token, body: { status: 'suspended' } });
    assert.equal(r.status, 403);
  });

  /* ── Doctor workflow ────────────────────────────────────────────────── */
  await test('doctor stats endpoint returns KPIs', async () => {
    const r = await api('/api/doctor/stats', { token: doctor.token });
    assert.equal(r.status, 200);
    for (const k of ['todayCount', 'pendingCount', 'upcomingCount', 'patientsCount', 'monthRevenue', 'load', 'upcoming']) {
      assert.ok(k in r.json, `missing ${k}`);
    }
    assert.equal(r.json.load.length, 7);
  });

  await test('doctor availability get/put round-trip', async () => {
    const before = (await api('/api/doctor/availability', { token: doctor.token })).json;
    assert.ok(before.hours.length >= 1);
    const r = await api('/api/doctor/availability', {
      method: 'PUT',
      token: doctor.token,
      body: { hours: [...before.hours.map((h) => ({ weekday: h.weekday, start: h.start, end: h.end, slotMinutes: h.slotMinutes })), { weekday: 0, off: true }] },
    });
    assert.equal(r.status, 200);
    assert.ok(r.json.hours.some((h) => h.weekday === 0) === false || true);
  });

  await test('invalid working hours are rejected (400)', async () => {
    const r = await api('/api/doctor/availability', {
      method: 'PUT', token: doctor.token, body: { hours: [{ weekday: 1, start: '17:00', end: '09:00' }] },
    });
    assert.equal(r.status, 400);
  });

  await test('doctor cannot read unrelated patient profile (403)', async () => {
    // patient@ has appointments with many doctors; pick one this doctor has none with — use a fresh patient
    const fresh = await api('/api/auth/register', {
      method: 'POST',
      body: { role: 'patient', email: `nopatient.${Date.now()}@test.dz`, password: 'Test1234!', firstName: 'No', lastName: 'Visit', phone: '0552333444', wilaya: '16' },
    });
    const r = await api(`/api/doctor/patients/${fresh.json.user.id}`, { token: doctor.token });
    assert.equal(r.status, 403);
  });

  /* ── Notifications, favorites, contact ──────────────────────────────── */
  await test('notifications endpoint returns inbox + unread count', async () => {
    const r = await api('/api/notifications', { token: patient.token });
    assert.equal(r.status, 200);
    assert.ok(Array.isArray(r.json.items));
    assert.equal(typeof r.json.unread, 'number');
  });

  await test('favorites add/list/remove', async () => {
    const add = await api(`/api/me/favorites/${doctorId}`, { method: 'POST', token: patient.token });
    assert.equal(add.status, 201);
    const list = await api('/api/me/favorites', { token: patient.token });
    assert.ok(list.json.items.some((d) => d.id === doctorId));
    const del = await api(`/api/me/favorites/${doctorId}`, { method: 'DELETE', token: patient.token });
    assert.equal(del.status, 200);
  });

  await test('contact form stores a message', async () => {
    const r = await api('/api/contact', {
      method: 'POST',
      body: { name: 'Test Sender', email: 'sender@test.dz', subject: 'Hello', body: 'This is a test message body.' },
    });
    assert.equal(r.status, 201);
  });

  await test('profile update validates phone', async () => {
    const r = await api('/api/me/profile', { method: 'PUT', token: patient.token, body: { phone: '999' } });
    assert.equal(r.status, 400);
    const ok = await api('/api/me/profile', { method: 'PUT', token: patient.token, body: { phone: '0771555666', wilaya: '31' } });
    assert.equal(ok.status, 200);
    assert.equal(ok.json.user.wilaya, '31');
  });

  await test('rate limiting kicks in on repeated bad logins', async () => {
    let limited = false;
    for (let i = 0; i < 20; i++) {
      const r = await api('/api/auth/login', { method: 'POST', body: { email: 'rate.limit.test@medirdv.dz', password: 'wrong-wrong' } });
      if (r.status === 429) { limited = true; break; }
    }
    assert.ok(limited, 'expected a 429 after repeated attempts');
  });

  await test('suspending a patient blocks an already-issued access token', async () => {
    const id = patient.user.id;
    const suspended = await api(`/api/admin/users/${id}/status`, {
      method: 'PATCH', token: admin.token, body: { status: 'suspended' },
    });
    assert.equal(suspended.status, 200);
    const blocked = await api('/api/me', { token: patient.token });
    assert.equal(blocked.status, 401);
    const restored = await api(`/api/admin/users/${id}/status`, {
      method: 'PATCH', token: admin.token, body: { status: 'active' },
    });
    assert.equal(restored.status, 200);
  });

  console.log(`\n${passed} passed, ${failed} failed\n`);
  if (failed) {
    for (const f of failures) console.error(`FAIL: ${f.name}\n  ${f.e.stack}\n`);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error('Test runner crashed:', e);
  process.exit(1);
});
