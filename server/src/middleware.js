// Authentication & role-based authorization middleware.
import { verifyAccessToken, fail } from './lib.js';

export function requireAuth(req, _res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(fail(401, 'UNAUTHENTICATED', 'Authentication required.'));
  try {
    const payload = verifyAccessToken(token);
    req.user = { id: Number(payload.sub), role: payload.role, email: payload.email };
    next();
  } catch {
    next(fail(401, 'INVALID_TOKEN', 'Your session has expired, please sign in again.'));
  }
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) return next(fail(401, 'UNAUTHENTICATED', 'Authentication required.'));
    if (!roles.includes(req.user.role)) {
      return next(fail(403, 'FORBIDDEN', 'You do not have permission to perform this action.'));
    }
    next();
  };
}

/** Ownership guard for appointments: the patient, the doctor, or an admin. */
export function assertAppointmentAccess(req, appointment) {
  if (!appointment) throw fail(404, 'NOT_FOUND', 'Appointment not found.');
  const isOwner =
    req.user.role === 'admin' ||
    appointment.patient_id === req.user.id ||
    appointment.doctor_id === req.user.id;
  if (!isOwner) throw fail(403, 'FORBIDDEN', 'You do not have access to this appointment.');
  return appointment;
}
