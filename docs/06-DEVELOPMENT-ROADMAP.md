# SmartApply AI — Agreed Project Phases

Follow these phases in this order. Mark a phase complete only when its listed work and acceptance evidence exist. Codex challenge lifecycle mapping is at the end.

## Phase 1 — Documentation (complete)

- Product problem, target user, feature scope and explicit limitations.
- Detailed user journey, functional requirements, AI behavior and release acceptance.
- React/Vite + TypeScript + Tailwind, FastAPI/Python, MySQL architecture and API contract.
- MySQL entities, ownership, status transitions, source freshness, deletion and migration rules.
- Security/privacy controls, decisions, UI states and staged delivery plan.

**Exit:** `docs/01`–`09`, `DECISIONS.md`, `AGENTS.md`, README and evidence pack agree on product and stack. **Complete.**

## Phase 2A — UI/UX design

Design before implementation: dashboard, Login, Register, Resume, Saved Jobs/Application Tracking, Job Match, Interview Preparation, and Settings/Deletion. Specify information hierarchy, desktop/mobile behavior, empty/loading/error/success states, form validation, accessible labels/focus, AI freshness notices, and the distinction between saved job and applied application.

**Exit:** `docs/09-UI-UX-DESIGN.md` describes each requested page, navigation, reusable components, visual system, responsive behavior and accessibility rules. **Complete.**

## Phase 2B — Frontend development (React + Vite + TypeScript + Tailwind)

1. Keep the existing Vite project; align its shell and navigation with the approved design.
2. Build Login and Register with beta account-recovery and AI privacy disclosures.
3. Build Dashboard, Resume upload/manage, Saved Jobs, Job/Application tracking, Match, Interview Prep, and Settings pages.
4. Keep API access behind typed `apiRequest` contracts. Phase 3 replaces the old API implementation while preserving the page contract.
5. Implement responsive layout and explicit loading, empty, validation, error, stale, and success states.
6. Run the frontend production build and record actual output.

**Exit:** all designed pages are navigable, accessible and responsive; the production frontend build succeeds. **Complete:** the current Vite implementation covers all listed pages and `npm run build` passed after the current UI fix.

## Phase 3 — Backend development (Python + FastAPI + MySQL)

1. Finalize local environment, MySQL Compose service, SQLAlchemy, Alembic and health endpoint.
2. Implement registration/login/logout, hashed passwords, revocable opaque sessions, HttpOnly cookie, CSRF/Origin checks and owner dependency.
3. Add MySQL migrations/models for users, sessions, resume metadata, jobs and applications.
4. Implement private PDF upload/extraction/deletion with 5 MB and content validation.
5. Implement owner-scoped job CRUD, explicit application creation, status graph, notes/dates and dashboard aggregation.
6. Return stable response/error envelopes, safe not-found semantics and request IDs.

**Exit:** CRUD/auth works against MySQL; user isolation, CSRF, upload constraints, application transitions and deletion paths are verified by focused tests. Keep provider calls disabled for this phase.

## Phase 4 — AI integration

1. Resolve provider/model, provider data terms, retention, global budget and deployment constraints in `DECISIONS.md`.
2. Add a server-only provider adapter for resume analysis, job match and interview question generation.
3. Validate structured output; bound inputs and outputs; include prompt-injection defenses and safe retry/rate limits.
4. Persist provider/model/timestamp and resume/job source versions; mark stale results and replace regenerated questions.
5. Integrate UI progress/failure/retry and AI advisory disclosures. Keep all core CRUD usable when AI is off.

**Exit:** all three operations work with configured provider or show truthful unavailable/failure states; output is never fabricated or presented as hiring decision.

## Phase 5 — Testing and deployment

1. Run frontend build, Python compile/lint, focused unit/integration tests and MySQL migration checks.
2. Verify auth/CSRF, cross-account IDs, upload boundaries, application transitions, AI invalid/failure/stale paths, deletion, responsive and keyboard flows.
3. Run dependency and secret scans; fix release blockers and record actual outcomes.
4. Select host/region, MySQL, private file storage, secret management, backups, retention and cost in `DECISIONS.md`.
5. Deploy a staging release, run health/smoke and backup restore checks, document rollback, then produce a live URL or runnable release.

**Exit:** reproducible test evidence and runnable release are available. Deployment and security claims must identify the environment where verified.

## Challenge lifecycle evidence mapping

| Challenge stage | Project evidence |
|---|---|
| Understand | Problem, PRD, user needs, risks |
| Plan | This phase plan, architecture, data/flow design |
| Build | Frontend/API code and meaningful commits |
| Test | Exact commands, test report and outcomes |
| Review | Security/accessibility/code review and resulting fixes |
| Document | README, product/architecture/design docs, evidence pack |
| Ship | Runnable/live release and smoke/rollback evidence |
| Automate | CI, migrations, scans and repeatable release checks |
