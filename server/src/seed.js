// Seed script — demo accounts, doctors, schedules, appointments, reviews.
// Idempotent: does nothing if users already exist. Run: npm run seed
import bcrypt from 'bcryptjs';
import db, { run, get, all, notify } from './db.js';

if (process.env.NODE_ENV === 'production') {
  console.error('[seed] refusing to create demo data in production.');
  db.close();
  process.exit(1);
}

if (get('SELECT COUNT(*) AS c FROM users').c > 0) {
  console.log('[seed] database already seeded — nothing to do.');
  process.exit(0);
}

/* Deterministic PRNG so demo data is reproducible. */
let s = 20261217;
const rnd = () => {
  s |= 0; s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];

function weekdayOf(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

// "Today" in Africa/Algiers
const DZ = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Algiers', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const parts = {};
for (const { type, value } of DZ.formatToParts(new Date())) parts[type] = value;
const TODAY = `${parts.year}-${parts.month}-${parts.day}`;
const NOW_MIN = `${TODAY}T${parts.hour}:${parts.minute}`;

const hash = (p) => bcrypt.hashSync(p, 10);

db.exec('BEGIN');
try {
  /* ── Admin ────────────────────────────────────────────────────────────── */
  run(
    `INSERT INTO users (email, password_hash, role, first_name, last_name, phone, wilaya, lang) VALUES (?,?,?,?,?,?,?,?)`,
    'admin@medirdv.dz', hash('Admin123!'), 'admin', 'Medirdv', 'Admin', '0770000000', '16', 'en',
  );

  /* ── Doctors ──────────────────────────────────────────────────────────── */
  const DOCTORS = [
    { email: 'amina.belkacem@medirdv.dz', first: 'Amina', last: 'Belkacem', specialty: 'Cardiologist', degree: 'MD, Cardiology — Université d\'Alger', years: 14, wilaya: '16', commune: '1601', clinic: 'Clinique El Djazair, Alger', address: '12 Rue Didouche Mourad, Alger', price: 5000, rating: 4.8, whatsapp: '0550112233', verified: 1, bio: 'Cardiologist with 14 years of experience in interventional cardiology and preventive care. Fellow of the Algerian Society of Cardiology.', hours: [[1, '09:00', '16:00'], [2, '09:00', '16:00'], [3, '09:00', '16:00'], [4, '09:00', '16:00'], [6, '09:00', '13:00']] },
    { email: 'karim.benali@medirdv.dz', first: 'Karim', last: 'Benali', specialty: 'General Practitioner', degree: 'MD — Université d\'Oran', years: 9, wilaya: '31', commune: '3113', clinic: 'Centre Médical Benali, Oran', address: '45 Bd de la Soummam, Oran', price: 2500, rating: 4.6, whatsapp: '0661445566', verified: 1, bio: 'General practitioner focused on family medicine, follow-up of chronic conditions and preventive screening.', hours: [[1, '08:00', '17:00'], [2, '08:00', '17:00'], [3, '08:00', '17:00'], [4, '08:00', '17:00'], [5, '08:00', '17:00'], [6, '08:00', '12:00']] },
    { email: 'sarah.meziane@medirdv.dz', first: 'Sarah', last: 'Meziane', specialty: 'Dermatologist', degree: 'MD, Dermatology — Université de Constantine', years: 11, wilaya: '25', commune: '2501', clinic: 'DermaCare, Constantine', address: '8 Rue Larbi Ben M\'hidi, Constantine', price: 4000, rating: 4.9, whatsapp: '0770778899', verified: 1, bio: 'Dermatologist specialising in medical and aesthetic dermatology, acne and skin cancer screening.', hours: [[1, '10:00', '18:00'], [2, '10:00', '18:00'], [4, '10:00', '18:00'], [5, '10:00', '18:00'], [6, '10:00', '14:00']] },
    { email: 'yacine.haddad@medirdv.dz', first: 'Yacine', last: 'Haddad', specialty: 'Pediatrician', degree: 'MD, Pediatrics — Université de Sétif', years: 8, wilaya: '19', commune: '1901', clinic: 'Pediatrie Plus, Sétif', address: '22 Bd des Frères Bouaziz, Sétif', price: 3000, rating: 4.7, whatsapp: '0555334455', verified: 1, bio: 'Pediatrician caring for newborns through adolescents — vaccination schedules, growth follow-up and acute illnesses.', hours: [[1, '09:00', '15:00'], [2, '09:00', '15:00'], [3, '09:00', '15:00'], [5, '09:00', '15:00'], [6, '09:00', '13:00']] },
    { email: 'lina.boumediene@medirdv.dz', first: 'Lina', last: 'Boumediene', specialty: 'Gynecologist', degree: 'MD, Gynecology — Université d\'Alger', years: 16, wilaya: '16', commune: '1605', clinic: 'Maternité Ennour, Alger', address: '3 Chemin Bachir El Ibrahimi, Alger', price: 4500, rating: 4.8, whatsapp: '0662990011', verified: 1, bio: 'Gynecologist-obstetrician with 16 years of practice: prenatal follow-up, fertility consultations and menopause care.', hours: [[1, '09:00', '14:00'], [3, '09:00', '14:00'], [4, '09:00', '14:00'], [5, '09:00', '14:00']] },
    { email: 'omar.zerrouki@medirdv.dz', first: 'Omar', last: 'Zerrouki', specialty: 'Orthopedist', degree: 'MD, Orthopedics — Université d\'Annaba', years: 12, wilaya: '23', commune: '2301', clinic: 'Ortho Sport, Annaba', address: '17 Bd Front de Mer, Annaba', price: 4000, rating: 4.5, whatsapp: '0771223344', verified: 1, bio: 'Orthopedic surgeon treating musculoskeletal injuries, sports trauma and joint disorders.', hours: [[1, '09:00', '17:00'], [2, '09:00', '17:00'], [4, '09:00', '17:00'], [5, '09:00', '17:00']] },
    { email: 'nadia.cherif@medirdv.dz', first: 'Nadia', last: 'Cherif', specialty: 'Neurologist', degree: 'MD, Neurology — Université de Tizi Ouzou', years: 10, wilaya: '15', commune: '1501', clinic: 'NeuroCare, Tizi Ouzou', address: '5 Rue des Frères Achiou, Tizi Ouzou', price: 5500, rating: 4.7, whatsapp: '0556445566', verified: 1, bio: 'Neurologist managing headaches, epilepsy, stroke follow-up and neuromuscular disorders.', hours: [[2, '10:00', '16:00'], [3, '10:00', '16:00'], [4, '10:00', '16:00'], [6, '10:00', '14:00']] },
    { email: 'farid.messaoudi@medirdv.dz', first: 'Farid', last: 'Messaoudi', specialty: 'Ophthalmologist', degree: 'MD, Ophthalmology — Université d\'Oran', years: 13, wilaya: '31', commune: '3115', clinic: 'Vision Oran', address: '9 Bd de Frontière, Es Sénia', price: 3500, rating: 4.6, whatsapp: '0663556677', verified: 1, bio: 'Ophthalmologist: cataract, glaucoma, refractive errors and diabetic retinopathy screening.', hours: [[1, '08:30', '15:30'], [3, '08:30', '15:30'], [4, '08:30', '15:30'], [5, '08:30', '15:30'], [6, '08:30', '12:30']] },
    { email: 'riad.kaci@medirdv.dz', first: 'Riad', last: 'Kaci', specialty: 'Dentist', degree: 'DDS — Université de Blida', years: 6, wilaya: '09', commune: '0901', clinic: 'Dental Blanc, Blida', address: '30 Rue Hassen Badaoui, Blida', price: 2500, rating: 4.4, whatsapp: '0772667788', verified: 0, bio: 'Dentist offering general dentistry, orthodontics and cosmetic procedures.', hours: [[1, '09:00', '17:00'], [2, '09:00', '17:00'], [3, '09:00', '17:00'], [4, '09:00', '17:00'], [5, '09:00', '17:00']] },
    { email: 'hicham.boudiaf@medirdv.dz', first: 'Hicham', last: 'Boudiaf', specialty: 'ENT Specialist', degree: 'MD, ENT — Université de Constantine', years: 7, wilaya: '25', commune: '2503', clinic: 'ORL Centre, Constantine', address: '14 Rue Belkacem Bakhti, Constantine', price: 3500, rating: 4.5, whatsapp: '0557778899', verified: 0, bio: 'ENT specialist treating sinusitis, hearing loss, throat disorders and sleep apnoea.', hours: [[1, '09:00', '16:00'], [2, '09:00', '16:00'], [5, '09:00', '16:00'], [6, '09:00', '13:00']] },
  ];

  const doctorIds = [];
  for (const d of DOCTORS) {
    const r = run(
      `INSERT INTO users (email, password_hash, role, first_name, last_name, phone, wilaya, commune, lang)
       VALUES (?,?,?,?,?,?,?,?,?)`,
      d.email, hash('Doctor123!'), 'doctor', d.first, d.last, d.whatsapp, d.wilaya, d.commune, 'fr',
    );
    const id = Number(r.lastInsertRowid);
    doctorIds.push(id);
    run(
      `INSERT INTO doctor_profiles
       (user_id, specialty, bio, degree, years_experience, clinic_name, address, price, whatsapp,
        languages, verified, rating, reviews_count, accepts_cash, accepts_baridimob)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,0,1,?)`,
      id, d.specialty, d.bio, d.degree, d.years, d.clinic, d.address, d.price, d.whatsapp,
      JSON.stringify(rnd() > 0.3 ? ['fr', 'ar'] : ['fr', 'ar', 'en']), d.verified, d.rating,
      d.verified && d.whatsapp ? 1 : 0,
    );
    for (const [wd, start, end] of d.hours) {
      run('INSERT INTO working_hours (doctor_id, weekday, start_time, end_time, slot_minutes) VALUES (?,?,?,?,30)', id, wd, start, end);
    }
    run('INSERT INTO time_off (doctor_id, date, reason) VALUES (?,?,?)', id, addDays(TODAY, 7 + Math.floor(rnd() * 10)), 'Congé annuel / Annual leave');
    notify(id, 'welcome_doctor', {}, '/doctor');
  }

  /* ── Patients ─────────────────────────────────────────────────────────── */
  const PATIENTS = [
    { email: 'patient@medirdv.dz', first: 'Samir', last: 'Amrani', phone: '0550123456', wilaya: '16', commune: '1601' },
    { email: 'lila.bourouba@medirdv.dz', first: 'Lila', last: 'Bourouba', phone: '0661234567', wilaya: '31', commune: '3113' },
    { email: 'riad.tahar@medirdv.dz', first: 'Riad', last: 'Tahar', phone: '0771345678', wilaya: '25', commune: '2501' },
    { email: 'nesrine.ouali@medirdv.dz', first: 'Nesrine', last: 'Ouali', phone: '0555456789', wilaya: '19', commune: '1901' },
    { email: 'mohamed.khelifi@medirdv.dz', first: 'Mohamed', last: 'Khelifi', phone: '0662567890', wilaya: '16', commune: '1609' },
  ];
  const patientIds = [];
  for (const p of PATIENTS) {
    const r = run(
      `INSERT INTO users (email, password_hash, role, first_name, last_name, phone, wilaya, commune, lang)
       VALUES (?,?,?,?,?,?,?,?,?)`,
      p.email, hash('Patient123!'), 'patient', p.first, p.last, p.phone, p.wilaya, p.commune, 'fr',
    );
    patientIds.push(Number(r.lastInsertRowid));
    notify(Number(r.lastInsertRowid), 'welcome_patient', {}, '/');
  }

  /* ── Appointments (respect working hours & the unique slot index) ─────── */
  const COMMENTS = [
    'Très professionnel, consultation claire et à l\'écoute.',
    'Excellent médecin, je recommande.',
    'Attente courte, diagnostic précis.',
    'Très satisfait du suivi.',
    'Doctor listened carefully and explained everything.',
    'Consultation efficace, merci.',
  ];
  const REASONS = [
    'Douleurs thoraciques récurrentes / recurring chest pain',
    'Bilan annuel / annual check-up',
    'Maux de tête persistants / persistent headaches',
    'Suivi tensionnel / blood pressure follow-up',
    'Éruption cutanée / skin rash',
    'Contrôle enfant / child check-up',
    'Douleur au genou / knee pain',
    'Consultation de routine / routine visit',
  ];

  let apptCount = 0;
  for (let offset = -35; offset <= 16; offset++) {
    const date = addDays(TODAY, offset);
    const wd = weekdayOf(date);
    for (let di = 0; di < doctorIds.length; di++) {
      const doc = DOCTORS[di];
      const dayHours = doc.hours.find((h) => h[0] === wd);
      if (!dayHours) continue;
      const bookings = Math.floor(rnd() * 4); // 0–3 per doctor per day
      if (bookings === 0) continue;
      const [, start, end] = dayHours;
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      const slots = [];
      for (let t = sh * 60 + sm; t + 30 <= eh * 60 + em; t += 30) {
        slots.push(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`);
      }
      const used = new Set();
      for (let b = 0; b < bookings; b++) {
        const time = pick(slots);
        if (used.has(time)) continue;
        used.add(time);
        const startIso = `${date}T${time}`;
        if (offset < 0 && startIso > NOW_MIN) continue;
        if (offset >= 0 && startIso <= NOW_MIN && offset === 0) continue;
        const patientId = pick(patientIds);
        let status;
        if (offset < 0) status = rnd() < 0.82 ? 'completed' : rnd() < 0.6 ? 'cancelled' : 'rejected';
        else if (offset === 0) status = rnd() < 0.6 ? 'confirmed' : 'pending';
        else status = rnd() < 0.68 ? 'confirmed' : rnd() < 0.7 ? 'pending' : 'cancelled';
        const [t1, t2] = time.split(':').map(Number);
        const endMin = t1 * 60 + t2 + 30;
        const endIso = `${date}T${String(Math.floor(endMin / 60)).padStart(2, '0')}:${String(endMin % 60).padStart(2, '0')}`;
        try {
          run(
            `INSERT INTO appointments (doctor_id, patient_id, start_time, end_time, status, reason, type, payment_method, price, payment_status, created_at)
             VALUES (?,?,?,?,?,?,?,?,?,?, datetime('now', ?))`,
            doctorIds[di], patientId, startIso, endIso, status,
            pick(REASONS), rnd() < 0.75 ? 'consultation' : 'follow_up',
            rnd() < 0.7 ? 'cash' : 'baridimob', doc.price,
            status === 'completed' ? (rnd() < 0.75 ? 'paid' : 'unpaid') : 'unpaid',
            `${-Math.floor(rnd() * 40) - 1} days`,
          );
          apptCount++;
          if (status === 'completed' && rnd() < 0.75) {
            run(
              'INSERT INTO reviews (doctor_id, patient_id, rating, comment, created_at) VALUES (?,?,?,?, datetime(\'now\', ?))',
              doctorIds[di], patientId, Math.min(5, Math.max(3, Math.round(doc.rating + (rnd() - 0.5)))),
              pick(COMMENTS), `${-Math.floor(rnd() * 30) - 1} days`,
            );
          }
        } catch (e) {
          if (!String(e.message).includes('UNIQUE')) throw e;
        }
      }
    }
  }

  // Recompute rating aggregates from actual reviews
  for (const id of doctorIds) {
    const agg = get('SELECT AVG(rating) AS avg, COUNT(*) AS c FROM reviews WHERE doctor_id = ?', id);
    if (agg.c > 0) run('UPDATE doctor_profiles SET rating = ?, reviews_count = ? WHERE user_id = ?', Math.round(agg.avg * 10) / 10, agg.c, id);
  }

  /* ── Favorites ────────────────────────────────────────────────────────── */
  run('INSERT INTO favorites (patient_id, doctor_id) VALUES (?,?)', patientIds[0], doctorIds[0]);
  run('INSERT INTO favorites (patient_id, doctor_id) VALUES (?,?)', patientIds[0], doctorIds[2]);
  run('INSERT INTO favorites (patient_id, doctor_id) VALUES (?,?)', patientIds[1], doctorIds[1]);

  /* ── Notifications from recent bookings ───────────────────────────────── */
  const recent = all(`SELECT id, doctor_id, patient_id, start_time FROM appointments ORDER BY created_at DESC LIMIT 15`);
  for (const a of recent) {
    notify(a.doctor_id, 'appointment_requested', { startTime: a.start_time }, '/doctor/appointments');
  }

  /* ── Contact messages ─────────────────────────────────────────────────── */
  run(
    'INSERT INTO contact_messages (name, email, phone, subject, body) VALUES (?,?,?,?,?)',
    'Amine Larbi', 'amine.larbi@example.dz', '0550987654', 'Question about BaridiMob',
    'Bonjour, est-ce que le paiement BaridiMob est disponible pour toutes les cliniques ?',
  );
  run(
    'INSERT INTO contact_messages (name, email, phone, subject, body) VALUES (?,?,?,?,?)',
    'Sofia Merabet', 'sofia.merabet@example.dz', null, 'Partnership',
    'We run a clinic network in Oran and would like to onboard 12 doctors on Medirdv.',
  );

  /* ── Platform settings ────────────────────────────────────────────────── */
  const settings = {
    platformName: 'Medirdv', bookingWindowDays: '30', cancellationPolicyHours: '6',
    maintenance: '0', supportEmail: 'support@medirdv.dz', defaultCurrency: 'DZD',
  };
  for (const [k, v] of Object.entries(settings)) {
    run('INSERT INTO settings (key, value) VALUES (?,?) ON CONFLICT(key) DO NOTHING', k, v);
  }

  db.exec('COMMIT');
  const users = get('SELECT COUNT(*) AS c FROM users').c;
  console.log(`[seed] done — ${users} users, ${apptCount} appointments, reviews & notifications created.`);
} catch (e) {
  db.exec('ROLLBACK');
  console.error('[seed] failed, rolled back:', e);
  process.exit(1);
}
