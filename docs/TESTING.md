# Testing report

## Automated results

The current API suite completed with **41 passed, 0 failed** (`npm run test:api`) against the local Express API and a disposable seeded database. In addition to the existing registration/login, refresh-token rotation, booking-window, double-booking, rescheduling, cancellation, RBAC/ownership, admin, availability, notification and rate-limit coverage, it verifies that doctor registration accepts blank optional practice fields and that suspending an account immediately blocks an already-issued access token.

Frontend verification completed with:

- `npx tsc --noEmit` — passed.
- `npm run build` — passed (Vite production build).
- HTTP smoke checks — production SPA returned HTTP 200, API health returned HTTP 200, and the app's CSP, X-Frame-Options, nosniff and Referrer-Policy headers were present. Caddy/HSTS was not runtime-tested because Docker/Podman is unavailable.

### One-off real-browser QA

A headless Chromium/Playwright run against the production build and a disposable seeded SQLite database covered patient and doctor registration, login/logout, public doctor search/profile, booking and cancellation, patient/doctor/admin dashboards, role denial, suspended-session expiry, direct nested-route refresh, French/English/Arabic switching, Arabic RTL, and mobile layouts at 390 px. It found and fixed: a CSP-blocked inline appearance script, dropdown content being discarded, and doctor registration rejecting blank optional practice fields. The production build was rechecked; the selected browser flows passed after those fixes. The temporary browser runner was not added as a project dependency or CI suite.

The production build emitted a large shared JavaScript entry and Recharts chunk; page-level lazy loading is enabled. Consider finer vendor chunking if further first-load reduction is needed.

## Run the API suite safely

The test file expects a running API. Use a disposable DB; tests mutate it:

```sh
DATABASE_PATH=./server/data/test-medirdv.db PORT=8788 npm run seed
DATABASE_PATH=./server/data/test-medirdv.db PORT=8788 npm run dev:api
# another terminal
PORT=8788 npm run test:api
```

Use Node 22+ to get the built-in SQLite module. The generated test database is gitignored.

## Manual QA checklist

A browser-based E2E runner is not included. Before a production release, manually test the following with seeded accounts and a disposable DB:

### Booking and permissions

- [ ] Patient can search/filter, open a verified provider, select a future available slot, submit and see a pending booking.
- [ ] Same-slot parallel booking yields exactly one success and one conflict; patient overlap is rejected.
- [ ] Patient can cancel and request a reschedule; doctor approval revalidates the requested slot; decline keeps the original booking.
- [ ] Doctor can accept/reject requests, complete/cancel visits, set hours/time off and view today's calendar.
- [ ] Patient cannot view another patient's records; doctor cannot view a patient without a visit relationship; only admins can use admin APIs.
- [ ] A pending/unverified doctor is not bookable until verified.

### Localization, accessibility and responsive layout

- [ ] At 360 px, 768 px and desktop widths, inspect public pages, booking, patient, doctor and admin layouts; check drawers, tables/cards, filters, forms and charts for overflow.
- [ ] Switch to Arabic and inspect `dir=rtl`, input/select placement, navigation, calendar, modal and chart labels.
- [ ] Keyboard through navigation, dialogs, forms, dropdowns and buttons; confirm visible focus and that dialogs close/restore focus correctly.
- [ ] Test reduced-motion preference and keyboard/screen-reader labels for icon-only actions.

### Environment and release

- [ ] Confirm DZD, +213 numbers and `Africa/Algiers` formatting on the target host.
- [ ] Confirm payment labels never imply settlement and WhatsApp links require a manual send.
- [ ] Confirm public maintenance notice is visible when enabled and settings are admin-only.
- [ ] Confirm production cookie `Secure`, strong JWT secret, persistent DB and backup restoration.

The checklist above remains follow-up manual work; the one-off browser session covered the selected paths listed above, not the complete matrix. No critical API booking/security test failed. Full 360/768 px, device, screen-reader, reduced-motion and detailed RTL QA remain release gates.
