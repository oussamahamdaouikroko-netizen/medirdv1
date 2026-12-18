# Production deployment

This application is a Node.js 22+ Express API, a static Vite frontend, and a local SQLite database. The production server serves both the API and the built SPA from one origin, so a single Linux VM or a container host with persistent storage is the simplest supported deployment model. GitHub Pages, static-only hosting, and ephemeral/serverless filesystems are not compatible with the SQLite backend.

## Recommended free/low-cost path

**Best-fit no-cost candidate to evaluate first: Oracle Cloud Infrastructure (OCI) Always Free Linux VM.** OCI currently documents up to 2 OCPUs/12 GB RAM of Ampere A1 capacity and 200 GB of combined boot/block-volume storage in the Always Free allowance; this is enough to run the Node 22 container, SQLite volume and TLS proxy on one host. The VM + block-volume model is materially better suited to this app than static-only or ephemeral serverless/free PaaS offerings. See [OCI Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm).

Treat OCI as a **prototype/pilot option, not a production guarantee**: compute may be unavailable in the selected home region, idle Always Free instances may be reclaimed, quotas/account eligibility can change, and the free tier is not an uptime, backup, privacy or compliance commitment. This repository has no OCI-specific config and no cloud account was provisioned. Confirm the current quota and terms in the target account, use an ARM64-compatible Ubuntu image, and check image/Compose compatibility before setup. Other hosts are only comparable if they provide a continuously running Node process and a persistent writable volume; static hosting (including GitHub Pages) and ephemeral filesystems are not suitable for SQLite.

### OCI Always Free VM provisioning notes

1. In OCI, select a home region with available Always Free A1 capacity. Create a **VM.Standard.A1.Flex** instance with an ARM64 Ubuntu image; choose 1 OCPU/6 GB for a small pilot or up to the documented free 2 OCPUs/12 GB. Check the Always Free-eligible label and account limits before creating the VM. Keep the boot/block volume when changing or recreating instances, and enable volume backups.
2. Assign a public IP and configure the VCN security list/network security group and host firewall: allow TCP 22 only from your admin IP; allow TCP 80/443 publicly; optionally allow UDP 443 for HTTP/3. Do not publish the API's 8787 port. Point the chosen DNS A/AAAA record at the VM.
3. SSH to Ubuntu and install Docker Engine plus the Compose plugin from its maintained ARM64 Ubuntu packages (or Docker's official Ubuntu repository). Verify with `sudo docker version` and `sudo docker compose version`. Clone this repository and check out the reviewed, approved commit; do not deploy an unreviewed branch tip. The `medirdv-data` named volume survives app-container replacement and host reboot while the VM's Docker storage/boot volume is preserved; configure off-host database backups as well.
4. Follow the remaining compose steps below, then verify HTTPS health, registration/login, the dashboards and backup/restore procedures. Stop if the Always Free eligibility label or quota is absent; do not proceed under an assumption of zero cost.

**For production patient/health data:** prefer a maintained, backed-up VM or a supported managed database/service with a documented privacy and retention agreement. Before launch, the operator must assess the health-data rules applicable to the deployment jurisdiction, configure encrypted backups and test restoration, monitoring and incident response.

## Included container setup

The repository contains a multi-stage `Dockerfile`, `compose.yaml`, and `Caddyfile` for a single-host deployment. Docker/Compose or a compatible OCI runtime is required. The API container runs unprivileged, read-only except `/tmp` and the persistent `/data` volume, and drops Linux capabilities. Caddy terminates TLS and reverse-proxies the app. A persistent Docker volume stores SQLite.

1. Provision a Linux host with Docker Engine and the Compose plugin. Point a DNS A/AAAA record for the chosen hostname at the host. Permit inbound TCP 80 and 443 (and UDP 443 if HTTP/3 is desired).
2. Clone this repository and check out the reviewed release/branch. Do not copy `.env` into the image or commit production secrets.
3. Create a protected JWT secret file **outside the checkout** (the host must make it readable to the container's unprivileged UID 1000):

   ```sh
   sudo install -d -m 0700 /etc/medirdv
   sudo sh -c 'umask 077; openssl rand -base64 48 > /etc/medirdv/jwt_secret'
   sudo chown 1000:1000 /etc/medirdv/jwt_secret
   sudo chmod 0400 /etc/medirdv/jwt_secret
   ```

   Never put the actual secret in chat, Git, shell history, the Compose file, or build arguments. Back it up only through an approved secret-management process. Rotating it invalidates existing access and refresh tokens.
4. Set non-secret deployment variables in the host environment or a host-only `.env` file next to `compose.yaml` (not committed):

   ```dotenv
   DOMAIN=appointments.example.org
   CORS_ORIGINS=https://appointments.example.org
   JWT_SECRET_FILE=/etc/medirdv/jwt_secret
   ```

   `CORS_ORIGINS` is a comma-separated allowlist. If the frontend is served from this same origin, no separate CORS origin is normally needed; include only trusted origins that truly call the API cross-origin. Do not use `*` with credentials.
5. Build and start the stack:

   ```sh
   docker compose build --pull
   docker compose up -d
   docker compose ps
   docker compose logs --tail=100 medirdv caddy
   ```

   Caddy obtains and renews TLS automatically after public DNS and firewall routing are correct. Check `https://$DOMAIN/api/health`, the login/registration flows, and the host's resource/storage alerts.
6. Create the initial admin **once**, only after the API is healthy and before public launch. Generate a unique password (at least 16 characters) into a temporary protected host file outside the repository, and set `BOOTSTRAP_ADMIN_PASSWORD_FILE` to its absolute path along with `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_FIRST_NAME`, and `BOOTSTRAP_ADMIN_LAST_NAME`. Run the one-off command in the app container, then remove the temporary file and unset the variables immediately:

   ```sh
   docker compose run --rm \
     -e BOOTSTRAP_ADMIN_EMAIL='admin@example.org' \
     -e BOOTSTRAP_ADMIN_FIRST_NAME='Site' \
     -e BOOTSTRAP_ADMIN_LAST_NAME='Administrator' \
     -e BOOTSTRAP_ADMIN_PASSWORD_FILE='/run/bootstrap/admin_password' \
     --volume /etc/medirdv/admin_password:/run/bootstrap/admin_password:ro \
     medirdv npm run admin:bootstrap
   ```

   Restrict the temporary password file to the container's UID 1000, mode `0400`; do not use a password on the command line. The bootstrap command refuses to create another admin if one already exists, does not create demo users, and does not print the password. Remove the temporary file immediately after the command succeeds. Sign in, rotate to a unique operational password if policy requires, and secure the administrator mailbox.
7. Keep `medirdv-data` persistent. Arrange encrypted off-host backups of the SQLite database, WAL files as appropriate, and relevant secret material using an application-consistent procedure. Backups must be access-controlled and restoration-tested. Do not run concurrent app instances against a local SQLite file or put it on an unreliable network filesystem.

## Environment and operations

- `NODE_ENV` is set to `production` by the production start script before application modules load. Production requires `JWT_SECRET` or `JWT_SECRET_FILE`, resolving to a unique secret of at least 32 bytes. The example and development fallback secrets are rejected.
- `DATABASE_PATH` defaults to the repository's server data location in development; production Compose sets it to `/data/medirdv.db` on the persistent volume.
- `PORT` defaults to `8787`; `HOST` defaults to `0.0.0.0`.
- `CORS_ORIGINS` optionally lists allowed browser origins separated by commas. Keep the allowlist exact.
- Express sets a restrictive Content Security Policy and standard response headers; Caddy adds HSTS over HTTPS. If replacing Caddy, preserve HTTPS, HSTS and safe forwarding-header behavior at the new edge proxy.
- The included Compose stack sets `TRUST_PROXY=1` for its single directly connected Caddy hop; the API port is internal-only (not published on the host). Keep it that way. If you change the proxy topology, recalculate the trusted-hop setting and ensure the outer proxy replaces untrusted forwarding headers before enabling proxy trust.
- `npm run admin:bootstrap` is an explicitly guarded, one-time operation. It needs `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_FIRST_NAME`, `BOOTSTRAP_ADMIN_LAST_NAME`, and `BOOTSTRAP_ADMIN_PASSWORD_FILE`; never supply the password as an environment value.
- `npm run seed` is for development/demo data only; do not run it against production patient data.

## Local verification

```sh
npm ci
npm run build
npm run test:security
DATABASE_PATH=/tmp/medirdv-test.db PORT=8788 npm run seed
DATABASE_PATH=/tmp/medirdv-test.db PORT=8788 npm run dev:api
# In another shell:
PORT=8788 npm run test:api
npm audit
```

`npm run test:api` is a client suite and requires the API to be running; point the server at a fresh disposable database, never production data. Also validate the production start/healthcheck and Compose configuration in a Docker-enabled environment before deployment.
