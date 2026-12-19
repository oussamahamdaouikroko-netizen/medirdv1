# Architecture

## System shape

```text
Browser
  ├─ React + TypeScript SPA (Vite in development; dist/ in production)
  └─ relative /api requests
       └─ Express API (same-origin in production; Vite proxy in development)
            └─ node:sqlite database
```

The frontend calls relative paths such as `/api/doctors` through `src/lib/api.ts`. Vite proxies `/api` to the local API during development. In production, Express serves the built `dist/` directory and the SPA fallback, so a separate web server is optional. No browser code calls localhost.

## Frontend

- `src/App.tsx` owns lazy-loaded public, patient, doctor and admin routes.
- `src/lib/auth.tsx` refreshes the session on mount and exposes the current user and role-specific profile.
- `src/lib/api.ts` attaches the in-memory access token and uses a single-flight refresh on a `401`.
- `src/i18n/` contains parallel `en`, `fr` and `ar` dictionaries. `I18nProvider` sets `lang` and `dir`; Arabic uses RTL styles and Cairo typography. French is the default.
- `src/components/ui/` contains project-owned, shadcn-style controls composed with Radix. Motion is used for state changes rather than decorative continuous animation.
- `src/data/algeria.ts` provides the localized wilaya/commune catalogs; `src/data/specialties.ts` is the shared specialty list.

## API modules

`server/src/index.js` mounts:

- `/api/auth` — register, login, refresh, logout and session identity.
- `/api/doctors` and `/api/contact` — public directory, profile, availability slots, reviews, contact form and a safe public platform banner flag.
- `/api/appointments` — patient booking, own appointment list/details, cancellation and reschedule requests.
- `/api/me` — own profile/password, patient favorites and patient stats.
- `/api/notifications` — current user's notification inbox.
- `/api/doctor` — doctor-only stats, appointments/status transitions, patients, weekly hours/time-off, revenue and own profile.
- `/api/admin` — admin-only platform stats, doctor/patient management, verification, appointment monitoring, reports, settings and contact messages.

Role checks run server-side through `requireAuth`/`requireRole`. Patient and doctor detail APIs enforce ownership; the doctor patient-profile endpoint only returns patients who have booked with that doctor. The admin appointment endpoint is read-only; state changes use the guarded role-specific endpoints.

## Authentication and security controls

- Passwords use bcryptjs.
- Short-lived JWT access tokens are held in memory in the browser.
- Refresh tokens are opaque, stored hashed in SQLite and rotated. The refresh cookie is `HttpOnly`, scoped to `/api/auth`, `SameSite=Lax`, and `Secure` in production. Reuse revokes the token family.
- Server-side input validation, account status checks, role authorization, appointment ownership checks and in-memory rate limiting are applied.
- Standard security headers are set by Express. Production startup refuses the development JWT secret.
- The JSON body parser caps requests at 1 MiB. There is no file-upload endpoint in this release.

## Booking and calendar integrity

Times are stored as `YYYY-MM-DDTHH:MM` wall-clock values in `Africa/Algiers`. Availability is generated from a doctor's weekday hours and slot length, less time off, active appointments and past times.

Booking and reschedule approval run inside SQLite transactions:

1. Validate the time shape, date, current time and doctor's working-hours slot.
2. Reject slots already taken by an active `pending`, `confirmed` or `reschedule_requested` appointment.
3. Reject patient-time overlaps.
4. Insert/update the appointment. A partial unique index on active doctor/start-time combinations is a final integrity guard and is translated to `409 SLOT_TAKEN`.

A patient reschedule creates `reschedule_requested` and stores the requested slot separately. The doctor can approve only after the requested slot is revalidated, or decline it and keep the original time. Status transitions are explicit in `server/src/routes/doctor.js`.

## Data model

Migration `001_init` in `server/src/db.js` creates users, doctor profiles, working hours, time off, appointments, favorites, reviews, refresh-token families, notifications, settings and contact messages. Foreign keys, `CHECK` constraints, indexes and the active-slot partial unique index provide database-level guardrails.

SQLite is a good zero-service, single-node fit for this version. It is not a horizontally shared database: use one API process/host per database file, keep the database on persistent storage, and move to a managed client/server database before multi-host scale-out.

## Localization and market defaults

- Initial UI language: French. Supported: French, Arabic, English.
- Arabic sets `dir="rtl"`; alignment uses logical Tailwind utilities where applicable.
- Default currency: DZD; phone validation accepts Algerian national/international formats.
- Time formatting and availability use `Africa/Algiers`.
- BaridiMob and cash are appointment/payment-method metadata; no money moves through the application.
