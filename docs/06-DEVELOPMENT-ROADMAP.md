# SmartApply AI — Step-by-Step Delivery Plan

The work proceeds in order. A stage is complete only when its listed artifacts exist and the evidence pack records real outcomes. Do not move forward by describing unimplemented work as finished.

## Stage 1 — Understand and document

**Goal:** settle the product boundary and target stack before changing code.

1. Confirm users/problem and product principles (`01-PROBLEM-STATEMENT.md`).
2. Define features, non-features, acceptance criteria, AI policy, and full user journey (`02-PRD.md`, `05-USER-FLOWS.md`).
3. Define Next.js/React + TypeScript, FastAPI/Python, MySQL, private file boundary, API contract, and repository structure (`03-SYSTEM-ARCHITECTURE.md`).
4. Define entities, indexes, ownership, statuses, source versions, deletion rules, and migration approach (`04-DATABASE-DESIGN.md`).
5. Define threat controls, operational limits, and user-facing limitations (`07-RISKS-AND-SECURITY.md`).
6. Record unresolved hosting/provider/legal/retention/budget decisions (`DECISIONS.md`).
7. Keep stage work and actual evidence commands in `CODEX-EVIDENCE-PACK.md`.

**Exit:** docs agree on product behavior and stack; no unresolved requirement contradiction blocks implementation. This stage is the current focus.

## Stage 2 — Foundation and local environment

1. Preserve current repo history and user changes; inspect working tree before edits.
2. Prepare `web/` Next.js App Router + React + TypeScript and `api/` FastAPI backend layout.
3. Add separate environment examples, Docker Compose MySQL, API health endpoint, and local run instructions.
4. Add Pydantic settings, SQLAlchemy engine/session, Alembic baseline, request IDs, CORS allowlist, and consistent error envelope.
5. Add a minimal frontend shell and API client with loading/error states.

**Exit:** web and API start locally; API health works; migration can initialize an empty MySQL DB; no secrets are committed.

## Stage 3 — Authentication and private workspace shell

1. Implement registration, login, logout, session storage/revocation, password hashing, CSRF and Origin checks.
2. Add protected Next.js workspace and account context.
3. Add account settings disclosure for beta recovery limitations and AI data handling.
4. Add owner-scoped dependency/repository pattern and not-found behavior.

**Exit:** unauthenticated API access is denied; successful login persists only through secure cookie; logout revokes session; state changes reject missing CSRF/origin; user A cannot read user B records.

## Stage 4 — Resume vertical slice

1. Add resume schema/migration and private-storage adapter.
2. Enforce single PDF, 5 MB max, MIME/extension/signature, extraction, empty-text and error paths.
3. Build upload/replace/delete UX and file state.
4. Add optional AI adapter contract and resume analysis only after server configuration and data terms are decided.
5. Add freshness metadata and stale handling.

**Exit:** valid resume persists privately; invalid cases return safe errors; AI off does not break upload; replacement invalidates prior analysis.

## Stage 5 — Jobs, applications, dashboard

1. Add jobs migration and owner-scoped manual CRUD.
2. Build accessible job form/list/detail and empty/error/loading states.
3. Implement explicit application creation after user applies; status transition validation and immutable applied date.
4. Add notes/date-only next action and dashboard aggregates.

**Exit:** saving a job alone creates no application; owner isolation is enforced; status graph is enforced; counts derive from current user data; no reminders are implied.

## Stage 6 — AI match and interview practice

1. Decide provider/model/retention and global budget before enabling provider access.
2. Implement typed match operation and output validation.
3. Implement typed interview question generation and regeneration replacement.
4. Add bounded retry, per-user and global limits, source-version currentness, and safe failure UX.

**Exit:** output is advisory and current only for exact source versions; invalid/provider failures persist no fabricated output; core CRUD works with AI disabled.

## Stage 7 — Review, hardening, and documentation

1. Review authorization/IDOR, input limits, uploads, cookies/CSRF, error/log redaction, and dependency configuration.
2. Add or complete focused unit/integration tests and frontend build checks.
3. Review keyboard flow, screen-reader names/status, mobile layouts, empty/loading/error states.
4. Review account/resume deletion idempotency and backup/retention text.
5. Update README and evidence pack with exact commands and observed outcomes.

**Exit:** release blockers have evidence; known gaps remain stated rather than hidden.

## Stage 8 — Ship and automate

1. Select hosting, region, MySQL, private file storage, secrets, backups, and budget.
2. Configure CI for frontend build, Python checks/tests, migration validation, and secret scanning.
3. Deploy staging with TLS; run smoke checks and restore rehearsal.
4. Verify a runnable release/live URL and rollback path.
5. Publish only after decisions and data-processing requirements are approved.

**Exit:** staged deployment and public runnable release are backed by environment evidence. Do not claim production/deployment success before this stage.

## Challenge evidence mapping

| Challenge stage | Repository evidence |
|---|---|
| Understand | Problem statement, PRD, decisions |
| Plan | This roadmap and approved acceptance criteria |
| Build | Source files and meaningful Git commits |
| Test | Commands, test reports, and real results in evidence pack |
| Review | Security/accessibility/code review notes and fixes |
| Document | README, architecture, flows, database and limitations |
| Ship | Runnable release/deployment URL and smoke evidence |
| Automate | CI and repeatable migrations/checks; only once implemented |
