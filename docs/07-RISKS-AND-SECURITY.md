# SmartApply AI — Risks and Security Controls

## Sensitive assets and threats

Assets include account credentials/session tokens, resume files and extracted text, job descriptions, application notes, AI results, MySQL data, and provider credentials. Main threats are account takeover, cross-user IDOR, CSRF, malicious/oversized PDF, prompt injection in resume/job text, provider outage or unexpected cost, sensitive logging, and incomplete deletion.

## Required controls

| Risk | Control |
|---|---|
| Password/session compromise | Argon2id (or reviewed bcrypt) password hashing; high-entropy opaque sessions with only token hash stored; short expiry; HttpOnly/Secure/SameSite cookie; logout revocation; secrets outside source. |
| CSRF/cookie abuse | Exact Origin allowlist plus session-bound CSRF token/header for every state-changing request. SameSite is additional protection. |
| IDOR/cross-user access | Derive owner from session; include `owner_id` in every private DB query; enforce same owner for related job/application; identical not-found response for absent/foreign records. |
| Unsafe upload | Enforce one PDF and 5 MB max; validate extension, MIME, signature and parser outcome; cap extracted text; store outside public assets with opaque key; never trust client filename. |
| Prompt injection / bad AI output | Treat resume/job text as untrusted; prompt for advisory output only; schema-validate and bound all output; source-version result; never fabricate; no automatic hiring decisions. |
| Provider data exposure/cost | Server-only key; explicit provider/model decision; minimal text; no identifiers; timeout, max one transient retry, per-user limits and global cost guard; provider disabled by default until approved. |
| Sensitive logs | Log request ID, route category, status and duration only; do not log credentials, resume/job/note text, tokens, or provider payloads. |
| Deletion failure | Idempotent pending/completed state; retry private file cleanup; block normal access while pending; document backup expiry only after policy is approved. |
| Dependency/configuration risk | Pin through lockfiles, review advisories, keep dev/prod config separate, use TLS and managed secrets, run secret scanning in CI before release. |

## Privacy and data handling

Resume and application data are private. The user must see a clear explanation before using provider-backed AI that relevant resume/job text is sent to the configured provider. Do not put sensitive data in URLs, client logs, analytics, error messages, or public frontend assets. Production requires a data-processing/retention review and a published retention/deletion policy.

## Known limitations

- Beta has no email verification or password reset.
- No OCR; scanned-only resumes cannot be analyzed.
- No job scraping, auto-apply, browser control, reminders, or external submissions.
- AI may be inaccurate, incomplete, biased, or unavailable. It is not a hiring decision.
- Production hosting, storage, provider, jurisdiction, retention, backups, and budget are not yet selected.

## Verification needed before release

Exercise unauthenticated access, cross-account IDs, CSRF/Origin failures, invalid credentials, malformed/oversized PDFs, provider timeout/invalid output, rate limits, account deletion retry, dependency scan, secret scan, accessibility, and backup restore. Record actual environment, commands, and results; do not label an unrun review as passed.
