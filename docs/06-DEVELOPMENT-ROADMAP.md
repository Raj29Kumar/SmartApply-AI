# SmartApply AI — Development Roadmap

## Delivery approach

Build the smallest end-to-end workflow first in a modular monolith. Work in vertical slices, keep each slice deployable, and defer integrations that are not needed to validate the core job-search workflow. Dates and estimates are intentionally omitted until the developer’s available hours and provider/hosting choices are known.

## Milestones

### 0. Decisions and foundation

Confirm LLM provider/model and data terms, hosting/region, private storage, backup retention period, global AI cost guard and environment configuration. Authentication is a 15-minute JWT HttpOnly cookie with CSRF controls and no refresh token in beta; PDF-only upload is capped at 5 MB. Establish repository conventions, local configuration example with placeholders, and deployment environments. Never add actual secrets to source control.

### 1. Authentication and shell

Deliver registration/login/logout, protected routes, shared layout, accessible forms, consistent API response/error envelope, cookie/CSRF behavior, and owner-scoped request pattern. Acceptance: unauthenticated access is blocked, invalid credentials reveal no account-existence detail, mutations without valid CSRF/origin are rejected, logout clears the cookie, and beta UI discloses that password reset/email verification are deferred.

### 2. Resume workflow

Deliver PDF-only upload validation (5 MB maximum), private storage boundary, text extraction without OCR, resume analysis through the provider adapter, display and retryable failure handling. Acceptance: malformed, empty, unsupported and unextractable PDFs have clear errors; valid analysis is validated; AI outage does not lose the uploaded resume.

### 3. Job and application tracking

Deliver manual job CRUD, distinct saved-job and tracked-application flows, defined status transitions and appliedAt behavior, notes/dates, ownership checks and dashboard counts. Acceptance: saving a job alone does not create an application; tracking starts at applied; invalid transitions are rejected; nextActionAt sends no reminder; cross-account identifiers return the same not-found result as missing resources.

### 4. Match and interview preparation

Deliver match feedback and interview question generation, typed outputs, source-version freshness, bounded retry, duplicate in-flight coalescing and rate limits. Acceptance: stale output is not shown as current, interview regeneration replaces prior output, and provider failure/invalid output is recoverable without fabricating results.

### 5. Product polish and verification

Complete empty/loading/error states, responsive and keyboard checks, idempotent deletion with retryable private-file cleanup and visible pending/completed status, operational logging, abuse limits, and focused tests. Fix release-blocking issues before rollout.

### 6. Staging and limited production release

Deploy with TLS, managed secrets, private storage, restricted database access, backups and health checks. Run smoke checks, restore rehearsal, and monitored limited release. Record incidents and user feedback before widening access.

## Testing strategy

- **Unit:** validation rules, status transitions, ownership helpers, AI output parsing and error mapping.
- **Integration:** API routes against an isolated test database; auth/session behavior; file validation/storage adapter; AI adapter with mocked provider responses.
- **End-to-end:** register/login, upload valid and invalid resume, create job, match, update application, generate questions, and account deletion.
- **Security-focused:** cross-user IDOR attempts, malformed/oversized uploads, MIME spoofing, prompt-injection-like resume text, rate/timeout behavior, and secret scanning.
- **Manual:** keyboard-only completion, small-screen layout, provider outage, empty dashboard and recovery from network errors.

Tests should cover user-visible behavior and security boundaries. Keep external AI calls out of ordinary automated tests; use a separately controlled smoke check if needed.

## Deployment and operations

Use separate staging/production configuration, CI checks for formatting/types/tests and secret scanning, immutable build artifacts, TLS, CORS allowlist, request and upload limits, MongoDB backups, private object storage, health endpoint, structured redacted logs and error monitoring. Document rollback and restore steps. Verify account/resume deletion across primary data and storage; document backup expiration. Pick explicit providers and service objectives before launch.

## Solo-developer prioritization

First prove the core workflow with manual job entry and one resume. Avoid scraping, notifications, queues, complex analytics and multi-provider orchestration until user evidence supports them. Maintain a short issue list and make each milestone independently reviewable.
