# Testing report

## Production-readiness private staging workflow

The GitHub Actions workflow `.github/workflows/container-stack.yml` builds and runs the Docker Compose stack natively on amd64 and arm64 runners. It uses a test-only Compose overlay that binds the API to loopback, local Caddy TLS, disposable mounted secrets/volumes, and synthetic accounts/appointments. It is an ephemeral CI test, not a provider-hosted or public staging deployment. The amd64 path installs Playwright Chromium and exercises registration/auth, doctor search, booking/cancellation, patient/doctor/admin dashboards, English/French/Arabic UI, RTL and a mobile viewport. Both architectures test the API, persistence across API container recreation, encrypted backup/restore and SQLite integrity.

**Latest result: passed.** Runs [50419665695 (push)](https://github.com/oussamahamdaouikroko-netizen/medirdv1/actions/runs/50419665695) and [50419673295 (PR)](https://github.com/oussamahamdaouikroko-netizen/medirdv1/actions/runs/50419673295), commit `d919f91`, passed on native amd64 and arm64 runners. The amd64 Playwright flow passed; browser installation/UI step is intentionally skipped on ARM64. Previous x86_64-only runs do not validate these new paths. See [PRODUCTION_READINESS.md](PRODUCTION_READINESS.md) for exact scope and remaining release gates and [HOSTING_COMPARISON.md](HOSTING_COMPARISON.md) for provider research; no cloud staging host has been provisioned.

## Automated results

The current API suite completed with **41 passed, 0 failed** (`npm run test:api`) against the local Express API and a disposable seeded database. In addition to the existing registration/login, refresh-token rotation, booking-window, double-booking, rescheduling, cancellation, RBAC/ownership, admin, availability, notification and rate-limit coverage, it verifies that doctor registration accepts blank optional practice fields and that suspending an account immediately blocks an already-issued access token.

Other local verification:

- `npm run test:security` — **4 passed, 0 failed** (production JWT guards/file loading and race-safe, password-redacting admin bootstrap).
- `npm run test:backup` — **1 passed, 0 failed** (synthetic WAL snapshot, authenticated encryption, restore/integrity, wrong-key and tamper rejection, no-overwrite, and retention).
- `npm run build` — passed (TypeScript and Vite production build).
- `npm audit` — **0 vulnerabilities**.
- Compose YAML parsed and its service/volume/secret topology was statically checked. The local sandbox has no Docker, Podman, buildah, container socket, OCI CLI/profile or VM device.
- GitHub-hosted remote Compose integration run **50415720242 passed** on a disposable Ubuntu x86_64 runner. It built and started the API, backup worker, and Caddy; verified API health over Caddy local TLS, HTTP-to-HTTPS redirect and HSTS; booted with a mounted JWT secret, logged in and made an authenticated request with a Secure/HttpOnly refresh cookie; checked first-admin creation/idempotency and no demo seed; observed scheduled encrypted backups; force-recreated the API container and confirmed the admin persisted; then decrypted the latest backup and passed SQLite `integrity_check`.
- New native multi-architecture Compose/staging runs **50419665695** and **50419673295** passed on the feature branch commit `d919f91`: image indexes contained both Linux amd64/arm64 manifests; both native runner builds exercised local HTTPS, secret-file bootstrap, synthetic API tests, container recreation and encrypted restore/integrity; amd64 additionally passed the Playwright production-SPA registration/search/booking/cancellation/dashboard/localization/RTL/mobile flow. Chromium/UI is intentionally skipped on ARM64.

These remote tests used synthetic data and Caddy's local issuer, not a public domain/certificate. They do not prove Let's Encrypt issuance/renewal, provider firewall routing, OCI A1 provisioning/capacity, off-host backup delivery, or cloud pricing.

### One-off real-browser QA

An earlier headless Chromium/Playwright run against the production build and a disposable seeded SQLite database covered patient and doctor registration, login/logout, public doctor search/profile, booking and cancellation, patient/doctor/admin dashboards, role denial, suspended-session expiry, direct nested-route refresh, French/English/Arabic switching, Arabic RTL, and mobile layouts at 390 px. It found and fixed a CSP-blocked inline appearance script, dropdown content being discarded, and doctor registration rejecting blank optional practice fields. The production build was rechecked and the selected flows passed after those fixes. A maintained Playwright dev dependency and narrower reproducible private-Compose CI flow have now been added; see the current run results above.

The production build emitted a large shared JavaScript entry and Recharts chunk; page-level lazy loading is enabled. Consider finer vendor chunking if further first-load reduction is needed.

## Run the API suite safely

The test file expects a running API. Use a disposable DB; tests mutate it:

```sh
cp .env.example .env # Safe development defaults; keep the generated .env untracked.
DATABASE_PATH=./server/data/test-medirdv.db PORT=8788 npm run seed
DATABASE_PATH=./server/data/test-medirdv.db PORT=8788 npm run dev:api
# another terminal
PORT=8788 npm run test:api
```

Use Node 22+ to get the built-in SQLite module. The generated test database is gitignored.

## Manual QA checklist

The private CI browser flow covers selected seeded/synthetic paths but not the full matrix. Before a production release, also manually test the following with synthetic accounts and a disposable DB:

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
