// Medirdv API server — Express entry point.
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import './db.js'; // runs migrations on import
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import appointmentRoutes from './routes/appointments.js';
import meRoutes from './routes/me.js';
import notificationRoutes from './routes/notifications.js';
import doctorRoutes from './routes/doctor.js';
import adminRoutes from './routes/admin.js';
import { ApiError, rateLimit } from './lib.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 8787);

app.disable('x-powered-by');
// Trust only the directly connected reverse proxy when explicitly configured.
// The production Compose stack uses one proxy hop (Caddy); do not expose the app
// port publicly when enabling this or client-supplied forwarding headers can spoof IPs.
app.set('trust proxy', process.env.TRUST_PROXY === '1' ? 1 : false);
app.use(express.json({ limit: '1mb' }));

/* ── Security headers & optional CORS ───────────────────────────────────── */
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'",
  );
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  const origins = (process.env.CORS_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.origin;
  if (origin && origins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  }
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.sendStatus(204);
  }
  next();
});

/* ── Routes ─────────────────────────────────────────────────────────────── */
app.get('/api/health', (_req, res) =>
  res.json({ ok: true, service: 'medirdv-api', time: new Date().toISOString() }),
);
app.use('/api/auth', authRoutes);
app.use('/api', publicRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/me', meRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/doctor', doctorRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', (_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Unknown API route.' } }));

/* ── Serve built SPA (production / single-port mode) ────────────────────── */
const dist = path.resolve(__dirname, '..', '..', 'dist');
if (fs.existsSync(path.join(dist, 'index.html'))) {
  app.use(express.static(dist));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(dist, 'index.html'));
  });
}

/* ── Error handling ─────────────────────────────────────────────────────── */
app.use((err, _req, res, _next) => {
  if (err instanceof ApiError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { code: 'BAD_JSON', message: 'Malformed request body.' } });
  }
  const safeCode = typeof err?.code === 'string' && /^[A-Z0-9_-]{1,40}$/.test(err.code)
    ? err.code
    : 'UNEXPECTED';
  // Never write raw exception messages/stacks or request data to production logs.
  console.error(`[api] ${safeCode}: unhandled request failure (details withheld)`);
  res.status(500).json({ error: { code: 'INTERNAL', message: 'Something went wrong on our side.' } });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[medirdv] API listening on http://0.0.0.0:${PORT}`);
});
