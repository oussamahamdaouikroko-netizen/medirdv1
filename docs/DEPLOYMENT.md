# Production deployment and operations

This is a Node.js 22+ Express API, a static Vite SPA, and a single-writer SQLite database. The supported container topology is one Linux host: the API serves both the SPA and API on one private Docker network; Caddy terminates TLS; a read-only backup worker creates encrypted SQLite snapshots. Static-only and ephemeral/serverless filesystems are not suitable for this SQLite deployment.

**No public deployment or merge has been performed.** Do not treat this project as ready for real patient data until every release gate in the production checklist has an owner and evidence.

## OCI Always Free: eligibility, capacity, and cost gate

Checked against Oracle's public [Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm), [Free Tier terms](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm), and [price list](https://www.oracle.com/cloud/price-list/) on **2026-12-17**. These published figures are not a check of this project's OCI account, region capacity, or final quote.

- The published Ampere A1 allowance is **1,500 OCPU-hours and 9,000 GB-hours per month**, described for Always Free tenancies as up to **2 OCPUs and 12 GB RAM total**. It is for the home region; the account must show the shape as Always Free eligible. The 200 GB block-volume allowance includes boot and data volumes together, with up to five volume backups. Always Free object storage is 20 GB for an account in Always Free-only state (50,000 requests/month); Oracle documents a different split while on trial/paid status. Outbound transfer allowance is 10 TB/month.
- The public price list currently shows A1 at **$0.01 per OCPU-hour** plus **$0.0015 per GB-hour** of memory. At 730 hours, 2 OCPUs/12 GB is about **$27.74/month at list rates** before free allowances; those resources fit within the published 1,500/9,000 monthly limits if the tenancy and instance qualify. This is a planning illustration, not a bill estimate.
- The price list shows block storage at **$0.0255/GB-month**, plus **$0.017/GB-month** for 10 VPUs (Balanced). That is about **$2.13/month for 50 GB** if outside the included storage allowance. Storage beyond quota, non-home-region volumes, extra compute, outbound traffic above allowance, object-storage overage, backups, paid networking/services, tax, and domain registration may add cost. Price and free-tier treatment can vary by region/account and change; use OCI's cost estimator for the exact design.
- Oracle documents temporary A1 **“out of host capacity”** errors and recommends trying another availability domain or retrying later. We have no OCI account/console access or live ARM capacity probe, so **account eligibility, quotas, and actual capacity in the chosen home region remain unverified**. Capacity can only be confirmed in the target tenancy at provisioning time. Oracle may reclaim Always Free instances it classifies as idle (all specified CPU/network thresholds, and for A1 memory, below 20% over a 7-day period).
- Oracle's [public region directory](https://www.oracle.com/cloud/public-cloud-regions/) lists **Morocco West (Casablanca) as Live** and does not list an Algeria region. Its [Free Tier FAQ](https://www.oracle.com/cloud/free/faq/) says availability is generally in commercial OCI regions, but exact choices can differ during sign-up; this does not verify signup eligibility from Algeria or A1 availability in Casablanca. A Casablanca host would be outside Algeria. Do not put patient data there until a qualified review confirms applicable Algerian privacy/health rules, cross-border transfer grounds, contractual protections, and explicit owner approval.
- Oracle says Free Tier has no SLA and Always Free-only users are not eligible for Oracle Support. The Free Trial advertises $300 for up to 30 days; paid resources created with trial credits can be reclaimed at trial end unless the account is upgraded. Do not use a temporary trial as the production availability or cost plan.

OCI is therefore, at most, a synthetic-data pilot candidate—not a production or zero-cost guarantee. Before provisioning, confirm the current eligibility label, home-region capacity, limits, volume usage, and full regional estimate in the target tenancy; configure a budget/usage alert and stop if any resource is billable or the quote is unacceptable. Free service is not an uptime, backup, privacy, or compliance commitment.

See [HOSTING_COMPARISON.md](HOSTING_COMPARISON.md) for the test-only comparison of Djezzy Cloud, HOSTARTS Algeria VPS and OCI, including public prices/unknowns, support/SLA/DPA caveats and a written-quote checklist. No provider has been selected or contacted.

For any public host, allow TCP 22 only from the operator's admin IP, TCP 80/443 publicly, and optionally UDP 443 for HTTP/3. Point DNS at the host. Do not expose API port 8787.

## Container configuration review

- `Dockerfile` builds the SPA and production dependencies in separate Node 22 stages. The runtime runs as the unprivileged `node` user and copies only runtime files. The app's SQLite volume is writable; the container root filesystem is read-only, `/tmp` is a tmpfs, and Linux capabilities are dropped.
- `compose.yaml` keeps the API port internal, requires a production JWT secret file, and persists SQLite in the `medirdv-data` named volume. Caddy exposes only 80/443 and persists its ACME state. The `backup` worker sees `/data` read-only, receives only the RSA **public** backup key, and writes encrypted files to a protected host directory. It does not receive the private decryption key.
- `Caddyfile` reverse-proxies the same-origin app, enables compression and adds HSTS (`max-age=31536000`). Caddy's automatic HTTPS needs correct public DNS and reachable TCP 80/443. HSTS is host-only (no `includeSubDomains`). Local CI can validate Caddy's TLS proxy using its internal issuer; that does **not** validate public ACME issuance or OCI ingress.
- Compose secrets sourced from files are read-only mounts, not a cloud secret manager. Keep the source secret files outside the checkout, do not put them in images or `.env`, and restrict host ownership/modes as below. The Compose stack assumes one directly-connected Caddy hop (`TRUST_PROXY=1`); do not publish the API port or change proxy topology without recalculating that trust setting.
- The app and SQLite file are not encrypted at the application layer while running. Enable/verify host block-volume encryption and host access controls. Backup encryption does not substitute for data-at-rest protection of the live database.

A GitHub-hosted Linux workflow at `.github/workflows/container-stack.yml` exercises the built Compose stack with synthetic data, local Caddy TLS, secret mounts, admin bootstrap, container recreation, and backup restore. Earlier x86_64 run **50415720242 passed**. Current native multi-architecture runs **50419665695** (push) and **50419673295** (PR) passed on amd64 and arm64; amd64 also passed the Playwright private-SPA flow. They make no public deployment and use no production credentials. They do not validate OCI A1 provisioning/capacity, public ACME, off-host backup delivery, cloud storage, or pricing; verify current checks again for any subsequent change.

## Prepare a host (only after approval)

1. Provision an eligible Linux VM or another continuously running Docker host with persistent storage. For OCI, use an ARM64 Ubuntu image and re-check live eligibility/costs as above. Configure public DNS and firewalls before asking Caddy for a public certificate.
2. Install Docker Engine and its Compose plugin from the host OS vendor or Docker's maintained repository. Verify `docker version` and `docker compose version`.
3. Check out the exact reviewed, approved release commit. Do not deploy an unreviewed branch tip. Do not copy `.env`, databases, patient data, private keys, or backups into the Git checkout.
4. Create a protected directory and the production JWT secret. Its host file owner must map to UID 1000 in the app container:

   ```sh
   sudo install -d -o root -g root -m 0700 /etc/medirdv
   sudo sh -c 'umask 077; openssl rand -base64 48 > /etc/medirdv/jwt_secret'
   sudo chown 1000:1000 /etc/medirdv/jwt_secret
   sudo chmod 0400 /etc/medirdv/jwt_secret
   ```

   Do not paste the secret into chat or shell commands, commit it, or store it in `.env`. Back it up only through the approved secret-management process. Rotating it invalidates access and refresh tokens.

5. Generate an RSA 3072-bit backup key pair **on a controlled machine**. The public key goes to the host; the private key must stay in a separate encrypted/offline key store with at least two access-controlled recovery copies. It must never be in Git, the running app service, the backup worker, or the backup destination. Loss of the private key makes all backups encrypted to its public-key fingerprint unrecoverable; key rotation requires retaining each old private key for its backups.

   ```sh
   umask 077
   openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out backup-private.pem
   openssl pkey -in backup-private.pem -pubout -out backup-public.pem
   # Securely transfer only the public key to the app host, then run there:
   sudo install -o root -g root -m 0644 backup-public.pem /etc/medirdv/backup-public.pem
   # Move backup-private.pem to the approved offline/encrypted key store; do not copy it to the app host.
   ```

6. Create the host backup directory outside the checkout. The worker runs as UID 1000 and rejects group/world-readable destination directories:

   ```sh
   sudo install -d -o 1000 -g 1000 -m 0700 /var/backups/medirdv
   ```

   The Compose backup worker takes a consistent SQLite snapshot using `VACUUM INTO`, compresses it, then encrypts it with AES-256-GCM and a random per-backup data key wrapped using RSA-OAEP-SHA256. The plaintext snapshot exists briefly only in the backup container's `/tmp` tmpfs and is deleted after each run. Set `BACKUP_TMPFS_SIZE` to at least the expected uncompressed database size plus headroom; tmpfs consumes host memory and too-small sizing makes the backup fail. The default is `1g`, not a capacity guarantee.

7. Create a host-only `.env` beside `compose.yaml` (mode 0600). Example non-secret settings:

   ```dotenv
   DOMAIN=appointments.example.org
   CORS_ORIGINS=
   JWT_SECRET_FILE=/etc/medirdv/jwt_secret
   BACKUP_PUBLIC_KEY_FILE=/etc/medirdv/backup-public.pem
   BACKUP_DIR=/var/backups/medirdv
   BACKUP_INTERVAL_SECONDS=86400
   BACKUP_RETRY_SECONDS=900
   BACKUP_RETENTION_DAYS=30
   BACKUP_HEALTH_MAX_AGE_SECONDS=259200
   BACKUP_TMPFS_SIZE=1g
   ```

   Same-origin SPA/API does not need a CORS origin. Include only exact trusted origins if clients genuinely call the API cross-origin. Compose fails closed if `DOMAIN`, JWT key, backup public key, or backup directory is missing.

8. Review the resolved configuration, build and start:

   ```sh
   chmod 0600 .env
   docker compose config --quiet
   docker compose build --pull
   docker compose up -d
   docker compose ps
   docker compose logs --tail=100 medirdv backup caddy
   curl -fsS "https://$DOMAIN/api/health"
   ```

   Confirm DNS and public ingress are correct before launch; Caddy obtains/renews certificates automatically. Confirm the browser sees a trusted certificate, correct HSTS and no mixed content. Do not publish the API port.

9. Create the first admin once, after the stack is healthy and before public launch. Use a protected temporary file outside the checkout; do not put the password on the command line or in an environment variable:

   ```sh
   sudo sh -c 'umask 077; openssl rand -base64 32 > /etc/medirdv/admin_password'
   sudo chown 1000:1000 /etc/medirdv/admin_password
   sudo chmod 0400 /etc/medirdv/admin_password
   docker compose run --rm --no-deps \
     -e BOOTSTRAP_ADMIN_EMAIL='admin@example.org' \
     -e BOOTSTRAP_ADMIN_FIRST_NAME='Site' \
     -e BOOTSTRAP_ADMIN_LAST_NAME='Administrator' \
     -e BOOTSTRAP_ADMIN_PASSWORD_FILE='/run/bootstrap/admin_password' \
     --volume /etc/medirdv/admin_password:/run/bootstrap/admin_password:ro \
     medirdv npm run admin:bootstrap
   sudo rm -f /etc/medirdv/admin_password
   ```

   The operation refuses to add another admin and does not seed demo data. Before removing the temporary file, record the generated password directly in the approved administrator password manager (never in chat or logs). Sign in, verify the admin mailbox, use a unique operational password, and enable MFA at the identity/edge layer if available; the app itself does not provide MFA.

## Encrypted backups and restore

The Compose `backup` worker creates a first snapshot on startup and then repeats at `BACKUP_INTERVAL_SECONDS` (default 24 hours); after a failure it retries at `BACKUP_RETRY_SECONDS` (default 15 minutes). `BACKUP_RETENTION_DAYS` defaults to 30 and prunes only its own aged encrypted snapshot files. The worker's healthcheck fails if no recent encrypted file exists. The versioned envelope authenticates its metadata and compressed SQLite payload with AES-256-GCM. This is a local backup directory on the same host by default; it is **not disaster recovery**. Before patient-data production, configure and monitor an encrypted off-host copy (object storage or an independent backup host), retention/immutability appropriate to policy, and a restore drill. The repository does not provision a cloud bucket, credentials, or off-host synchronization; no such account was available to test.

Check the worker and that files are ciphertext:

```sh
docker compose ps backup
docker compose logs --tail=100 backup
docker compose exec backup node server/src/backup.js --health
sudo find "$BACKUP_DIR" -maxdepth 1 -type f -name 'medirdv-*.mrdv' -printf '%TY-%Tm-%Td %TH:%TM %s bytes %f\n' | sort
```

To restore, first stop the app and backup writer; choose the correct private key by the backup's key ID (the restore tool verifies it). Bring the offline key to the host only for the restore window, make a protected container-readable temporary copy, and keep the original offline. Restore to a **new** filename in the persistent data volume; the tool authenticates the GCM tag, verifies gzip and SQLite integrity, and refuses to overwrite an existing output:

```sh
# Example only: obtain this key securely from the approved offline key store.
sudo install -o 1000 -g 1000 -m 0400 /secure/offline/backup-private.pem /etc/medirdv/restore-private.pem
docker compose stop medirdv backup
BACKUP_DIR=/var/backups/medirdv
backup_file='medirdv-YYYYMMDDTHHMMSSZ-<id>.mrdv' # replace with an actual filename from the directory above
docker compose run --rm --no-deps \
  --volume "$BACKUP_DIR:/run/restore/backups:ro" \
  --volume /etc/medirdv/restore-private.pem:/run/restore/private.pem:ro \
  medirdv node server/src/restore.js \
  --backup "/run/restore/backups/$backup_file" \
  --private-key /run/restore/private.pem \
  --output /data/medirdv.restore.db
```

The restore command above writes a new file in the persistent data volume and never overwrites the live DB. Verify it before swapping. With both `medirdv` and `backup` stopped, run this one-off atomic swap; it preserves the old DB and WAL/SHM sidecars under `.pre-restore` names and rolls the moves back if publishing the restored DB fails:

```sh
docker compose run --rm --no-deps medirdv node --input-type=module -e '
import fs from "node:fs";
const db = "/data/medirdv.db";
const restored = "/data/medirdv.restore.db";
const moves = [];
if (!fs.existsSync(restored)) throw new Error("Validated restore file is missing");
if (fs.existsSync(db + ".pre-restore")) throw new Error("Previous restore backup already exists");
try {
  for (const suffix of ["-wal", "-shm", ""]) {
    const from = db + suffix;
    const to = db + ".pre-restore" + suffix;
    if (fs.existsSync(from)) { fs.renameSync(from, to); moves.push([to, from]); }
  }
  fs.renameSync(restored, db);
} catch (error) {
  for (const [from, to] of moves.reverse()) if (fs.existsSync(from)) fs.renameSync(from, to);
  throw error;
}
'
```

Start the app and backup worker, verify health and expected records with authorized synthetic/test accounts, then keep the pre-restore files until sign-off. Remove the temporary private-key copy from the host after the operation. The private key must not be retained in a normal app container.

The encrypted files in `/var/backups/medirdv` remain on the same host and may be lost with the VM. Upload/copy only `.mrdv` ciphertext to the approved off-host destination. Alert on backup-worker health, backup age, failed uploads, free disk/tmpfs space, and restoration-test age. Never use real patient data in the CI workflow or QA drills.

## Environment and security operations

- `NODE_ENV` is set to `production` before app modules load. Production requires a unique JWT secret of at least 32 bytes via `JWT_SECRET` or `JWT_SECRET_FILE`; shipped development/example secrets are rejected.
- `DATABASE_PATH` is `/data/medirdv.db` in Compose. The `medirdv-data` Docker volume is persistent across container recreation on the same host, not across VM/volume deletion or host loss. Run a single API process against this local SQLite file; do not use an unreliable network filesystem or multiple writers.
- `BACKUP_DIR` must be a private absolute host path outside the checkout; worker writes encrypted `.mrdv` files with restrictive permissions. Backup tmpfs size must be monitored. A backup healthcheck is not an alert unless an external monitor watches it.
- `BACKUP_PUBLIC_KEY_FILE` contains only the recipient public key. Keep the corresponding private key separately/offline; maintain key IDs and retain prior private keys during rotation.
- `CORS_ORIGINS` is an exact comma-separated allowlist. Do not use `*` with credentials.
- Express sets CSP, frame protection, nosniff, referrer and permissions policies. Caddy provides HTTPS/HSTS. If replacing Caddy, preserve TLS, HSTS and safe forwarding-header behavior.
- The stack sets `TRUST_PROXY=1` for one directly connected Caddy hop; don't expose port 8787. If the topology changes, recalculate trusted proxies and make the outer proxy replace untrusted forwarding headers.
- `npm run seed` is for development/demo only and refuses production. `npm run admin:bootstrap` is a guarded one-time operation.
- Patient/health data creates legal, privacy and operational duties. The operator must determine applicable Algerian and other jurisdictional health/privacy rules, consent, retention, data-subject access/deletion, breach reporting, subprocessors and cross-border transfer requirements with qualified counsel. This guide is not legal/compliance advice.

## Production release checklist

- [ ] Approve a specific reviewed commit and change window; confirm PR checks and rollback owner. Do not deploy this work without explicit approval.
- [ ] In OCI or the selected host, verify current account eligibility, regional A1 capacity, quotas, exact free-tier labels and full price estimate; enable budget alerts.
- [ ] Confirm DNS, firewall/NSG, SSH restrictions, patching, disk encryption and secure admin access.
- [ ] Run Docker/Compose configuration validation and the container-stack integration workflow; separately test the exact target host architecture (OCI A1 is ARM64). Pin the Node and Caddy base images to reviewed digests for the release and document the patch/update cadence.
- [ ] Provision only synthetic initial accounts; create admin via the protected bootstrap procedure; verify no demo data/credentials and enable MFA outside the app where possible.
- [ ] Verify public certificate chain/renewal, HTTP-to-HTTPS redirect, HSTS, CSP, cookie `Secure`, same-origin behavior, and that port 8787 is unreachable externally.
- [ ] Verify persistent SQLite survives container restart/recreation; monitor host, disk, WAL growth and backup tmpfs capacity.
- [ ] Configure encrypted off-host backups and access controls; preserve private decryption keys offline in at least two recovery copies; run and document a restore drill before patient data.
- [ ] Add monitoring/alerting for API, Caddy certificate expiry, backup freshness/upload, disk, security events and incident response. Establish log retention/redaction.
- [ ] Obtain privacy/security review for patient data and document applicable law, consent, retention, access/deletion, breach response and third-party hosting terms.
- [ ] Perform accessibility, full device/responsive, penetration and operational acceptance testing; obtain explicit owner sign-off.

## Local verification

```sh
cp .env.example .env # Development-only defaults; never put production secrets in this file.
npm ci
npm run build
npm run test:security
npm run test:backup
DATABASE_PATH=/tmp/medirdv-test.db PORT=8788 npm run seed
DATABASE_PATH=/tmp/medirdv-test.db PORT=8788 npm run dev:api
# In another shell:
PORT=8788 npm run test:api
npm audit
```

`npm run test:api` needs a running API and a fresh disposable database; never run it against production data. `npm run test:backup` uses synthetic rows and temporary RSA keys only. The remote container workflow performs disposable container/TLS/persistence/bootstrap/backup/restore checks when GitHub Actions is enabled; it does not issue a public certificate, create an OCI resource, or test production cloud costs.
