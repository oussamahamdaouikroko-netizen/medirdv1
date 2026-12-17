# Testing report

## Automated results

The current API suite completed with **39 passed, 0 failed** (`npm run test:api`) against the local Express API and a disposable seeded database. The suite exercises registration/login, refresh-token rotation and replay revocation, phone validation, doctor search/profile/slots, appointment creation, configured booking-window enforcement (including the 30-day cap), double-booking and patient-overlap rejection, out-of-hours rejection, doctor status changes, rescheduling approval, cancellation, RBAC/ownership, admin platform-setting round trips, verification/monitoring, stats, availability validation, notifications, favorites, contact submission, profile validation and rate limiting.

Frontend verification completed with:

- `npx tsc --noEmit` — passed.
- `npm run build` — passed (Vite production build).
- HTTP smoke checks — Vite app returned HTTP 200, API health returned HTTP 200, doctor directory returned data, and the Vite preview host was accepted after allowlist configuration.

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

The checklist above is recommended manual work, not claimed as already automated or completed. No critical API booking/security test failed in the current suite; a real-browser cross-device/RTL QA pass remains a release gate.
