# Setup and deployment

## Environment variables

Copy `.env.example` to `.env` for local development. Node 22 loads it via `--env-file-if-exists`; existing process environment values take precedence.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `8787` | Express listen port. Bind address is `0.0.0.0`. |
| `JWT_SECRET` | development-only fallback | Secret for signing tokens. Set a unique, random secret for production; the server refuses the default in production. |
| `ACCESS_TOKEN_TTL` | `900` | Access-token lifetime in seconds (15 minutes). |
| `REFRESH_TOKEN_TTL` | `604800` | Refresh-token lifetime in seconds (7 days). |
| `DATABASE_PATH` | `./server/data/medirdv.db` | SQLite file path. The parent directory is created automatically. Keep this on persistent storage. |
| `CORS_ORIGINS` | empty | Comma-separated allowed origins only if the API is intentionally cross-origin. Same-origin deployment needs no CORS entry. |
| `NODE_ENV` | `development` | Production startup sets this to `production`; it enables secure cookies and secret validation. |

Generate a secret out of band, for example with `openssl rand -base64 48`. Do not commit `.env`, put a secret in frontend code, or paste credentials into source control.

## Local setup

```sh
cp .env.example .env
npm ci
npm run seed
npm run dev
```

- Vite: `http://localhost:5173`
- API: `http://localhost:8787`
- Health: `http://localhost:8787/api/health`

To use a disposable test database, start the API with environment overrides and run tests against that port:

```sh
DATABASE_PATH=./server/data/test-medirdv.db PORT=8788 npm run seed
DATABASE_PATH=./server/data/test-medirdv.db PORT=8788 npm run dev:api
# In another shell
PORT=8788 npm run test:api
```

`npm run test:api` is a client suite and expects the API to be running. It writes users, appointments and a contact message, so keep it away from production data.

## Production build and single-host deployment

Use Node.js 22+ on a host/container with a persistent writable volume. There are no required paid or external runtime services.

```sh
npm ci
npm run build
# Set secure environment variables in the host's secret manager/environment.
NODE_ENV=production PORT=8787 \
  JWT_SECRET='a-long-random-value-from-your-secret-manager' \
  DATABASE_PATH=/var/lib/medirdv/medirdv.db \
  npm start
```

`npm start` builds no frontend; run `npm run build` first. Express serves `dist/` and the SPA fallback and then serves `/api` routes. Put a TLS reverse proxy (Caddy, Nginx, or a platform equivalent) in front, terminate HTTPS there, and forward requests to the Node port. Keep the API port private to the proxy where possible.

For an initial production database, provision a new file and run `npm run seed` only if you intentionally want sample/demo users. The seed script does nothing when users already exist. Do not expose seed credentials in a real system; create a fresh admin through a controlled operational process or remove seeded demo data before launch.

## Persistence, backup and scaling

- Persist the whole `DATABASE_PATH` volume across restarts. SQLite is configured for WAL mode; do not copy only the main `.db` file while the database is actively writing. Use a SQLite-aware backup tool or stop the service before a file-level backup.
- Test a restore procedure before production and encrypt backups at rest.
- Run one API process against a given database file. Do not put the SQLite file on an arbitrary shared network filesystem or run multiple hosts against the same file.
- The included rate limiter is in-memory and resets on process restart; use an edge/proxy limiter or a shared limiter before scaling to multiple API instances.

## Release checklist

1. Set `NODE_ENV=production` and a unique high-entropy `JWT_SECRET`.
2. Remove seeded sample data and rotate all demo credentials.
3. Serve only over HTTPS; confirm refresh cookies have `Secure` set.
4. Set exact `CORS_ORIGINS` only if serving cross-origin; prefer same origin.
5. Configure persistent storage, backups, restore drill, log retention and alerting.
6. Run `npm run build`, `npm run test:api` against a disposable DB and the [manual QA checklist](TESTING.md).
7. Review [limitations](LIMITATIONS.md), especially payment, WhatsApp, uploads and notification delivery.

This repo includes a self-hostable production build. It has not been deployed to a public production domain in this work session; the Arena preview is a development environment, not a production deployment.
