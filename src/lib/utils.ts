import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Resolve a redirect query only when it remains on this origin. */
export function safeLocalRedirect(destination: string | null | undefined, fallback: string): string {
  const candidate = destination?.trim();
  if (!candidate || !candidate.startsWith('/') || candidate.startsWith('//')) return fallback;

  try {
    const origin = window.location.origin;
    const target = new URL(candidate, origin);
    if (target.origin !== origin) return fallback;
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return fallback;
  }
}

/* ── Timezone-aware formatting (Africa/Algiers) ─────────────────────────── */
const TZ = 'Africa/Algiers';

export function nowDZ(): { date: string; time: string; minute: string } {
  const p: Record<string, string> = {};
  for (const { type, value } of new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())) {
    p[type] = value;
  }
  const date = `${p.year}-${p.month}-${p.day}`;
  return { date, time: `${p.hour}:${p.minute}`, minute: `${date}T${p.hour}:${p.minute}` };
}

export function formatDateTime(iso: string, lang: string, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(iso.length === 16 ? iso + ':00' : iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    timeZone: TZ,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    ...opts,
  }).format(d);
}

export function formatDate(iso: string, lang: string, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(iso.length <= 10 ? iso + 'T00:00:00' : iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    timeZone: TZ,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...opts,
  }).format(d);
}

export function formatTime(iso: string, lang: string) {
  const d = new Date(iso.length === 16 ? iso + ':00' : iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(d);
}

export function weekdayOf(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function addDays(dateStr: string, n: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/* ── Money & phone ──────────────────────────────────────────────────────── */
export function formatDZD(amount: number, lang: string): string {
  const locale = lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-GB';
  return (
    new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(amount) +
    ' ' +
    (lang === 'en' ? 'DZD' : lang === 'ar' ? 'دج' : 'DA')
  );
}

export function normalizePhoneDZ(phone: string): string {
  const clean = phone.replace(/[\s().-]/g, '');
  if (clean.startsWith('+213')) return '0' + clean.slice(4);
  if (clean.startsWith('00213')) return '0' + clean.slice(5);
  return clean;
}

export function isPhoneDZ(phone: string): boolean {
  const clean = phone.replace(/[\s().-]/g, '');
  return /^(?:\+213|00213)?0?[5-7]\d{8}$/.test(clean);
}

export function initials(first?: string | null, last?: string | null): string {
  return `${(first || '?').charAt(0)}${(last || '').charAt(0)}`.toUpperCase();
}

export function timeAgo(iso: string, lang: string): string {
  const then = new Date(iso.includes('T') ? iso.replace(' ', 'T') + (iso.length === 19 ? 'Z' : '') : iso).getTime();
  const diff = Math.max(0, Date.now() - then);
  const min = Math.floor(diff / 60000);
  const rtf = new Intl.RelativeTimeFormat(lang === 'ar' ? 'ar' : lang, { numeric: 'auto' });
  if (min < 1) return rtf.format(0, 'minute');
  if (min < 60) return rtf.format(-min, 'minute');
  const h = Math.floor(min / 60);
  if (h < 24) return rtf.format(-h, 'hour');
  const d = Math.floor(h / 24);
  if (d < 30) return rtf.format(-d, 'day');
  const mo = Math.floor(d / 30);
  return rtf.format(-mo, 'month');
}
