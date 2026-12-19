# Medirdv production-readiness report

**Assessment date:** 2026-12-17 (UTC). **Scope:** secure preparation for a possible Algeria deployment; provider comparison is for synthetic-data testing only. No patient information, credentials or production secrets were used. No provider was contacted, no quote obtained, no cloud account provisioned, no public/production deployment performed, and PR #1 has not been merged.

## Executive status

**Not production-ready. No hosting provider is selected.** The existing Compose stack and local encrypted backup/restore implementation have useful x86_64 CI evidence, but there is no provider-hosted staging, no tested public ACME certificate, no target-host network test, no off-host backup delivery, no project-specific DPA, and no legal/privacy sign-off.

The latest audited repository commit before this work was `83454855694ba9d38454daf11a1093f466185e20` (`8345485`), PR #1 was open on `arena/6ac3a3c2-medirdv1`, and the prior x86_64 container checks passed. Git metadata for that HEAD and the new branch commits reports author/committer timestamps on **2026-12-19**, two days after this assessment date. The mismatch is unexplained; have the release owner verify the clock/provenance before release. Do not rewrite or deploy any commit until confirmed.

The repository now pins multi-platform Node and Caddy image-index digests. Native AMD64/ARM64 and synthetic private Compose/API tests passed in [push run 50419665695](https://github.com/oussamahamdaouikroko-netizen/medirdv1/actions/runs/50419665695) and [PR run 50419673295](https://github.com/oussamahamdaouikroko-netizen/medirdv1/actions/runs/50419673295) on commit `d919f91`. The AMD64 Playwright staging flow passed; its browser step is intentionally skipped on ARM64. Both runs verified index manifests, native container build/start, local TLS/HSTS, bootstrap, persistence, and encrypted backup/restore. This is CI on GitHub-hosted runners—not OCI capacity, a provider-hosted staging VM, public HTTPS, off-host backup delivery, or production validation.

See [test-only provider comparison](HOSTING_COMPARISON.md) for the full Djezzy Cloud, HOSTARTS VPS and OCI Always Free matrix, sources, conditional test recommendation and quote checklist.

## Repository and release-gate audit

| Area | Current evidence / finding | Gate |
| --- | --- | --- |
| Deployment instructions | `docs/DEPLOYMENT.md` documents one Linux host, Node/Express + static Vite SPA + single-writer SQLite + Caddy, Compose secrets, encrypted local backups and restore. GitHub ARM64 CI passed; target provider network/VM architecture, public DNS/ACME and ingress remain untested. | Review target-specific configuration before any deployment. Do not publish API port 8787. |
| Test instructions / feature coverage | `docs/TESTING.md` records API, security, backup, build, audit, prior browser QA and remaining accessibility/device/manual checks. The 41-test API suite passes locally; native Compose runs 50419665695 and 50419673295 passed synthetic API, UI (AMD64), restart/persistence and backup/restore checks. | Manual 360/768/desktop, keyboard/screen-reader, reduced-motion and full RTL accessibility review remain. CI's local TLS is not public HTTPS. |
| Limitations | `docs/LIMITATIONS.md` correctly identifies missing application MFA, plaintext live SQLite, single-host SQLite, in-memory rate limiting, local-only backups, no external alerts, no integrated payment/notification channels and no clinical record/file workflow. | Do not represent missing features as implemented. Do not process real patient data. |
| Current commit / PR | Pre-change HEAD was `8345485`; the tested code commit is `d919f91` on open PR #1. The latest push/PR matrix runs passed; this readiness-report update is documentation-only. The timestamp anomaly is recorded above. | Keep work on `arena/6ac3a3c2-medirdv1`; do not merge without approval. Reconfirm commit identity and the latest checks before any release. |
| Base-image immutability | Dockerfile Node and Compose Caddy references include SHA-256 multi-platform index digests; both indexes were inspected for Linux amd64/arm64 manifests and built successfully by the latest native matrix runs. | Pin/build validation passed for commit `d919f91`. This does not certify that the digest is currently patched; monitor upstream security releases and repeat on reviewed updates. |
| ARM64 | Workflow run 50419665695 (push) and 50419673295 (PR) both passed the full non-browser Compose/API/persistence/backup flow on native `ubuntu-24.04-arm`. | GitHub runner success establishes this container stack's CI ARM64 execution, not OCI A1 compatibility, provider capacity, or an Algeria host. OCI account/capacity remains unverified. |
| Hosting | No account, instance, quote or provider support ticket exists. The local Compose test stack runs only in disposable CI. | Obtain exact written quotes, contract/SLA/DPA and owner approval before a provider-hosted stage. |

## Container references and architecture

The current pins are Docker Library **index** digests (not architecture-specific child manifests):

- Node: `node:22-bookworm-slim@sha256:bb1bfa8eeb0ecbb463fc52f1b689d147b73f53cc57ab6cf0d22eb27504e27070`
- Caddy: `caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`

These values were initially selected as candidate multi-platform index digests. The current workflow inspected each immutable index for `linux/amd64` and `linux/arm64`, then built and ran the stack on native GitHub-hosted runners. Both architectures passed in runs 50419665695 and 50419673295 for commit `d919f91`. Pinning prevents mutable tag drift; it does not certify that the selected image is currently patched. Track upstream image updates and repeat the security/build checks on a reviewed cadence.

The production `compose.yaml` keeps API port 8787 internal. The new `.github/compose.ci.yaml` is test-only and binds it to `127.0.0.1` on an ephemeral Actions runner for synthetic test traffic; it is not used for production deployment.

## Security audit

| Control | Audit finding | Required action / residual risk |
| --- | --- | --- |
| JWT secrets | Production startup rejects missing/example/short secrets and supports a mounted secret file. Compose mounts the JWT secret read-only. Access tokens default to 15 minutes; refresh tokens default to seven days. | Generate and protect per-environment secrets outside Git. A secret rotation invalidates active sessions. No user credentials are present in this report. |
| Browser session tokens | Frontend keeps the short-lived access token in a JavaScript module variable (not localStorage/sessionStorage); refresh token is issued in an HttpOnly, SameSite=Lax cookie and is marked Secure in production. Earlier x86_64 CI checked HttpOnly/Secure on login, not this amended workflow. | Keep production same-origin HTTPS, test refresh/logout cookie behavior after TLS termination, and treat XSS as a session risk even though the access token is not persisted in browser storage. |
| MFA | No application-level MFA/2FA implementation is present. | Require MFA at the chosen identity/administrative access layer where available, and evaluate app MFA before inviting production users. It is not currently satisfied by the app. |
| Database at rest | `node:sqlite` stores a plaintext live database in `/data/medirdv.db`; the named volume is persistent across container recreation, not host/disk loss. | Enable and verify host/block-volume encryption and restrictive host access. Application/field-level database encryption is still absent. |
| Backup encryption / restore | Backup worker creates a SQLite `VACUUM INTO` snapshot and encrypts the archive with AES-256-GCM; the data key is wrapped using RSA-OAEP-SHA256. Worker receives only the public key; private key stays offline. Earlier CI restored a synthetic backup and passed SQLite integrity checks on x86_64. | Keep multiple access-controlled offline private-key copies and old decryption keys during rotation. Test actual off-host delivery and restore on the selected provider. The default backup directory is on the same host, so it is not disaster recovery. |
| Caddy HTTPS / HSTS | `Caddyfile` sets `Strict-Transport-Security: max-age=31536000`; Compose exposes 80/443 and proxies to the private API. Prior CI verified local TLS, redirect and HSTS. Public DNS, ACME issuance/renewal and external firewall routing have not been tested. | Verify trusted certificate chain, renewal, headers, cookies and reachability on a private approved domain before any public launch. The local CI certificate is not a public certificate. |
| SSH / firewall | No target provider host exists, so no SSH, OS firewall, NSG or inbound scan was performed. | Restrict SSH to a fixed admin IP, disable password/root SSH as appropriate, use key-based access and MFA for administrators, patch the host, and expose only required 80/443 (optional UDP 443). Never expose API 8787. |
| Rate limits | Registration/login and selected endpoints have in-process rate limits. Login is keyed by client IP and email. The bucket map is memory-local and resets on restart; it does not coordinate across instances. | Keep one app process for this SQLite design; add a shared limiter before multi-instance scaling. Monitor for abuse without logging request bodies or health details. |
| Logs / privacy | Application has no request-body/access-log middleware. Raw unexpected exception messages/stacks could disclose internal values; bootstrap output previously included the initial admin email. The current branch change replaces these with a safe error code and generic message, and removes the email from bootstrap output; a regression test checks bootstrap output. | Confirm after tests that logs contain no tokens, passwords, appointment reasons, contact forms or patient identifiers. Define access control, retention, export and deletion before collecting production operational logs. |
| Monitoring / alerts | There is `/api/health` and a backup worker healthcheck, but no external monitor, alert routing, certificate-expiry alert, log aggregation, security-event alert or tested on-call process is configured. | Add external uptime/disk/backup-age/cert-expiry and security alerts; ensure alerts do not include personal data. Assign a human owner and escalation path. |
| Incident response | No implemented incident-response automation or approved incident plan was evidenced at audit. | Use the incident-response checklist below as a starting point; obtain legal/provider notification terms and owner approval before patient-data use. |

### Incident-response checklist (not a substitute for a legal plan)

1. Name an incident lead and establish a secure channel; record discovery time, affected systems and initial containment without copying patient payloads into tickets or chat.
2. Restrict ingress or isolate the affected host through the provider firewall; if compromise is suspected, stop writes and preserve a protected, access-controlled copy of relevant system state. Do not destroy evidence or overwrite the only known-good backup.
3. Assess affected data and keys using authorized personnel; revoke sessions/rotate exposed application secrets and backup keys only with a recovery plan that retains required old backup keys.
4. Notify the provider, privacy/legal counsel and responsible service owner. Counsel should determine applicable ANPDP, affected-person, regulator and contractual notification duties and deadlines; this report intentionally does not state legal deadlines.
5. Recover from a verified encrypted backup in an isolated environment, validate integrity and access controls, patch/rotate credentials, and obtain owner approval before reconnecting service.
6. Document decisions, data scope, containment, communications and corrective actions; conduct a post-incident review. Avoid retaining unnecessary personal data in the incident record.

## Private Compose staging plan and current evidence

The staging workflow uses GitHub Actions as an ephemeral private test host, with the Caddy local issuer and synthetic disposable secrets. Its planned sequence is:

1. Build pinned images and inspect their multi-platform indexes, then run the stack natively on x86_64 and ARM64.
2. Exercise production-mode secret mounting and guarded admin bootstrap without demo seed; check local HTTPS, HTTP redirect and HSTS; create scheduled encrypted backups, recreate the API container, and restore/integrity-check a synthetic database.
3. Tear down that database/volume, create a fresh disposable staging volume, run the development-only synthetic seed while the production services stay in production mode, and execute the API suite.
4. On x86_64, use Playwright against the built SPA behind private Caddy TLS to test synthetic patient registration/login, doctor search, booking/cancellation, patient/doctor/admin dashboards, English/French/Arabic switching, RTL and a 390 px viewport.
5. Recreate the API container and verify persistence; create an encrypted backup of the synthetic staging dataset and restore it to a new temporary SQLite file; destroy the stack and its volumes.

**Result status:** passed on commit `d919f91`. Runs [50419665695 (push)](https://github.com/oussamahamdaouikroko-netizen/medirdv1/actions/runs/50419665695) and [50419673295 (PR)](https://github.com/oussamahamdaouikroko-netizen/medirdv1/actions/runs/50419673295) completed successfully on native AMD64 and ARM64 runners. Both validated multi-platform image indexes, production-mode container stack/local TLS, mounted secret/admin bootstrap, API tests, persistence after recreation, encrypted backup/restore and SQLite integrity. The AMD64 path additionally passed the Playwright patient registration, doctor search, booking/cancellation, patient/doctor/admin dashboard, English/French/Arabic RTL and 390px checks. ARM64 deliberately skips browser installation/UI. This is an ephemeral CI staging exercise using synthetic data; no external staging URL or provider exists. It does not validate a paid provider, public ACME, public ingress, off-host backup delivery, OCI A1 provisioning/capacity or legal compliance.

## Legal and data-protection risks

Hosting in Algeria is a location assertion, not a compliance determination. Before real patient/health data, qualified Algerian counsel and the accountable service owner must assess the currently applicable data-protection and health-service rules (including amendments), controller/processor roles, purpose and lawful basis, consent/notices, data minimization, sensitive/children's data, retention/deletion, access/correction requests, breach duties, judicial access, logging, provider/support staff access, subprocessors, data location for primary/replica/backup/log/telemetry copies, and international-transfer requirements. Obtain and review a signed, project-specific DPA and exit/return/deletion terms. Do not rely on website marketing, a general privacy notice, a VPS price page, or the data-centre country alone.

HOSTARTS' current public terms state an ARPCE authorization is “in progress” while other pages use compliance/residency language; get this discrepancy clarified in writing and reviewed by counsel. Djezzy's public terms and privacy notice are more explicit about Algerian location but do not by themselves constitute a project-specific signed DPA or measurable SLA. OCI's listed nearest region candidate is outside Algeria; no cross-border legal basis or contract has been approved. No legal conclusion is made here.

## Remaining blockers before any production decision

1. Written, SKU-specific provider quote and contract answers for price/taxes, architecture, Docker/Compose, residency of every copy, persistence, backups/restore, firewall, support, SLA, DPA and exit. No quote is on file.
2. Owner/counsel approval of hosting location and legal obligations; no provider selected.
3. Verified production-host disk encryption, SSH/firewall, OS patching, secret handling, MFA for administrators and incident escalation.
4. Encrypted off-host backup delivery, age/upload alerts, retention/key-custody policy and a provider-host restore drill. Existing backups are host-local unless a destination is configured.
5. External monitoring/alerting, privacy-safe operational logs, certificate renewal test and public HTTPS/ingress test on a controlled domain.
6. Full accessibility/responsive/language QA, independent security review/penetration test, rollback owner/change window and explicit owner release approval.

Until these gates are closed, keep all tests disposable and synthetic. Do not deploy publicly, merge PR #1 or use real patient information without explicit user approval.
