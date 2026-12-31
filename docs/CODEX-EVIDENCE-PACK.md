# Codex Build Challenge — Evidence Pack

This record separates completed work from planned work. It contains no user resume, credential, token, provider payload, or fabricated telemetry.

## Project

- Name in repository: SmartApply AI (public title is still open in `DECISIONS.md`).
- Goal: private job-search workspace; AI guidance is optional and advisory; user submits applications externally.
- Target stack: Next.js/React/TypeScript, FastAPI/Python, MySQL, SQLAlchemy/Alembic, private resume storage.

## Eight-stage lifecycle

| Stage | Evidence | State |
|---|---|---|
| Understand | `docs/01-PROBLEM-STATEMENT.md`, `docs/02-PRD.md`, `docs/07-RISKS-AND-SECURITY.md` | Product user, problem, scope, exclusions, data risks, and acceptance criteria documented. |
| Plan | `docs/06-DEVELOPMENT-ROADMAP.md` | Eight sequential delivery stages, per-stage exit criteria, and challenge-stage mapping documented. |
| Build | Existing `frontend/` and `backend/` | Earlier React/Vite + Express/Mongo implementation exists. Target Next.js/FastAPI/MySQL migration has not started. |
| Test | Existing historical records below | Earlier stack has historical local build and domain-test results. New-stack checks have not run. |
| Review | `docs/07-RISKS-AND-SECURITY.md`, repository diff review | Security controls and release verification checklist documented. No external security review claimed. |
| Document | `docs/01`–`09`, `DECISIONS.md`, `README.md`, this file | Documentation baseline updated for target product and stack. |
| Ship | Deployment evidence | Not performed. No live URL or runnable release verified. |
| Automate | CI evidence | Not configured/verified for the target stack. |

## Historical local checks from the prior implementation

These are previous outcomes recorded before the current documentation and stack migration. They do not verify the target stack:

| Date (UTC) | Command | Recorded result |
|---|---|---|
| 2026-12-31 | `cd frontend && npm run build` | Passed on prior Vite frontend. |
| 2026-12-31 | `npm run build:api` | Passed on prior TypeScript API. |
| 2026-12-31 | `npm run test:api` | Passed: 3 domain tests on prior API. |
| 2026-12-31 | `git diff --check` | Passed on earlier code changes; not a check of the current documentation diff. |

## Tool/model detail

- The session model and reasoning-effort identifier are not exposed in repository evidence; they are not guessed.
- Token counts and complete chat transcripts are not available as verified project telemetry; they are not invented.
- No external AI provider call or deployment is claimed for this documentation stage.

## Next evidence to collect

1. Stage 2: target-stack dependency/version lock, local startup, health endpoint, MySQL migration, and clean build results.
2. Auth/resume/jobs/application slices: focused tests, ownership/CSRF/upload evidence, and accessible states.
3. Review: actual code/security/accessibility findings and fixes.
4. Ship: deployment revision, live/runnable URL, smoke test, backup/restore, and rollback evidence.
5. Automate: CI run URL/result, migration validation, dependency and secret scan results.
