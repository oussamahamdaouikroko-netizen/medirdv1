# Medirdv

A responsive doctor-appointment platform for Algeria, built around verified provider profiles, live availability and a server-enforced booking workflow. The interface ships in French, Arabic (RTL) and English; Algeria/French is the initial experience.

## What is included

- **Public discovery:** home, about, doctor search/filters, doctor profile, booking, login, patient registration, doctor registration, contact and FAQ.
- **Patient workspace:** overview, appointments, booking, history, favorites, personal profile, notifications and settings.
- **Doctor workspace:** overview, today's visits, calendar, appointment management, patient directory and scoped patient profiles, weekly hours/time-off, revenue, account settings and notifications.
- **Admin workspace:** platform overview, doctor and patient management, booking monitoring, doctor verification, reports and platform settings/contact inbox.
- **Booking integrity:** availability is calculated from working hours, time off, active appointments and past times. The admin-configured booking horizon is enforced from 1 to 30 days for availability, bookings and rescheduling. Writes are checked server-side and backed by a partial unique SQLite index; a race for the same doctor/slot returns `409 SLOT_TAKEN`. Patient overlaps are rejected too.
- **Algeria-aware details:** 69 wilayas, 1,541 communes, +213 phone validation, `Africa/Algiers`, DZD, cash and BaridiMob as a **recorded preference only**.
- **Motion and accessibility:** Framer Motion transitions, staggered cards, animated charts/counters, skeleton and empty/error states, keyboard-focus styles, responsive drawers and RTL-aware layout.

Payment and WhatsApp are not falsely represented as completed integrations. BaridiMob is not processed by this release; WhatsApp actions open a prefilled `wa.me` conversation for the user to send manually. See [Limitations](docs/LIMITATIONS.md).

## Stack

- React 18 + TypeScript + Vite + React Router
- Tailwind CSS, hand-built shadcn-style primitives, Radix UI, Framer Motion, Lucide and Recharts
- Node.js 22 + Express + built-in `node:sqlite` (SQLite)
- No paid service is required. The API and static frontend can run together on one Node host.

## Quick start

Prerequisite: Node.js **22+** and npm.

```sh
cp .env.example .env
npm ci
npm run seed      # first run only; safe/idempotent on an already-seeded DB
npm run dev       # API :8787 + Vite :5173; Vite proxies /api to the API
```

Open `http://localhost:5173`. The server uses the `.env` file through Node's built-in `--env-file-if-exists` option. The default SQLite file is `server/data/medirdv.db` (gitignored).

### Demo accounts (development only)

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@medirdv.dz` | `Admin123!` |
| Patient | `patient@medirdv.dz` | `Patient123!` |
| Verified doctor | `amina.belkacem@medirdv.dz` | `Doctor123!` |
| Pending doctor | `riad.kaci@medirdv.dz` | `Doctor123!` |

The seed script creates sample profiles, working hours, reviews, notifications and appointments for local development; it refuses to seed when `NODE_ENV=production`, and the production frontend omits the demo-login controls and credentials. Do not keep seeded sample data in a real deployment.

## Useful commands

```sh
npm run dev          # API and web together
npm run dev:api      # Express API with Node watch mode
npm run dev:web      # Vite frontend
npm run seed         # idempotently populate a fresh database
npm run build        # TypeScript check + production Vite build
npm start            # production API + dist/ SPA (requires JWT_SECRET or JWT_SECRET_FILE)
npm run test:api     # API test client; requires the API already running
npm run test:security # production secret validation tests
npm run test:backup  # synthetic encrypted backup/restore tests
```

The API tests change the selected database. Use a disposable database when running them; see [Testing](docs/TESTING.md).

## Documentation

- [Architecture and data model](docs/ARCHITECTURE.md)
- [Setup, environment variables and deployment](docs/DEPLOYMENT.md)
- [Test report and manual QA checklist](docs/TESTING.md)
- [Known limitations and external integrations](docs/LIMITATIONS.md)
- [Research and open-source resources](docs/RESOURCES.md)

## Important production notes

Set a unique production JWT secret, use HTTPS, persist SQLite, and use one API instance per database. Compose includes an encrypted backup worker, but its local backup directory is not off-host disaster recovery: keep the RSA private decryption key offline and configure monitored off-host replication plus a restore drill before patient data. This repository is **not deployed to a public production domain**; review OCI cost/capacity and complete the production release checklist before launch.
