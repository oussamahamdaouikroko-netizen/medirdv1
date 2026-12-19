# Limitations and incomplete integrations

This release is a working appointment platform with a development preview and self-hostable production build. It is not yet a fully integrated production healthcare service.

## Payment

- **BaridiMob is not integrated.** Patients can choose it only when the doctor lists it as accepted; the choice is appointment metadata. No redirect, transfer confirmation, reconciliation or receipt is performed.
- Cash is also only a stated payment method. The app does not collect or confirm money.
- Appointment `paymentStatus` remains `unpaid` unless a real settlement process is implemented. Charts count consultation prices only for completed appointments; revenue is an operational statistic, not a payment-provider ledger.

## WhatsApp and notifications

- A doctor can save a WhatsApp number. Patient-facing contact and appointment actions generate a `wa.me` deep link with prefilled text; a person must open WhatsApp and press Send.
- There is no WhatsApp Business API, webhook, delivery callback, automatic notification or booking confirmation sent by the server. UI copy and tests must not claim a message was delivered.
- In-app notifications are stored and displayed. Email, SMS, browser push and external delivery channels are not configured.

## Files and medical records

- There is no file-upload endpoint or medical-document storage. This avoids accepting untrusted files in this release; avatars use initials/optional URL data rather than an upload flow.
- No electronic medical record, prescription, clinical note or diagnostic image workflow is included. Doctors can see appointment data for their own patients only.

## Operations and scale

- SQLite is designed for one service instance and persistent local storage in this version. The in-memory rate limiter is not distributed and resets on restart. Use a shared database/limiter before multi-host scaling.
- Compose now runs a scheduled encrypted backup worker and provides an authenticated restore CLI. It writes to a host-local directory by default; no off-host storage, replication credentials, monitoring integration or cloud restore drill is configured. The worker's SQLite snapshot briefly exists as plaintext on its bounded tmpfs; size that tmpfs and protect the host. Keep the RSA private key offline and retain prior keys across rotation.
- The live SQLite file is not application-encrypted. Protect the host/volume, backups and decryption keys separately; the named Docker volume does not survive deletion/loss of its host or underlying disk.
- Configure off-host backup upload, alerting, production logs, monitoring, incident response and a controlled administrator-provisioning process in the hosting environment.
- The database migration system currently contains the initial schema migration. Future schema changes need versioned migrations and a tested backup/restore plan.
- This session has not provisioned a public production domain or cloud account. The live Arena preview is temporary and not a production deployment.

## Product and compliance

- Demo accounts and synthetic bookings are for local evaluation only. Remove them before launch.
- No clinical advice is provided. Review local privacy, data-protection, health-service and payment obligations with qualified counsel before handling real patient data.
- Accessibility and responsive states are implemented in the UI, but the full screen-reader, reduced-motion, Arabic RTL and device matrix still needs the documented manual browser QA pass.
