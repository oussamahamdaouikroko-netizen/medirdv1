// Shared booking-window rules for public availability and appointment writes.
import { get } from './db.js';
import { addDays, algiersNow, fail } from './lib.js';

export const MAX_BOOKING_WINDOW_DAYS = 30;

export function bookingWindowDays() {
  const raw = Number(get("SELECT value FROM settings WHERE key = 'bookingWindowDays'")?.value);
  return Number.isFinite(raw) && raw > 0
    ? Math.max(1, Math.min(MAX_BOOKING_WINDOW_DAYS, Math.floor(raw)))
    : MAX_BOOKING_WINDOW_DAYS;
}

/**
 * Keep direct API calls aligned with the public availability window. The range
 * includes today and ends before today + the configured number of days.
 * Invalid and past values are left to assertSlotBookable for its usual errors.
 */
export function assertWithinBookingWindow(startTime) {
  if (typeof startTime !== 'string') return;
  const match = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d$/.exec(startTime);
  if (!match) return;

  const date = match[1];
  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return;

  const today = algiersNow().date;
  if (date < today) return;
  if (date >= addDays(today, bookingWindowDays())) {
    throw fail(400, 'BOOKING_WINDOW', 'This appointment is outside the current booking window.');
  }
}
