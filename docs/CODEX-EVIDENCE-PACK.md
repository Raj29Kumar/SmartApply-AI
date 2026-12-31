# Codex Build Challenge — Evidence Pack

This is the running record for the SmartApply AI build. It records local evidence only; it does not claim a deployed release or completion of unrun checks.

## Project goal

Help an individual job seeker keep one resume, manually saved roles, application progress, match guidance, and interview practice in one private workspace. AI guidance is fallible and advisory. Read `01-PROBLEM-STATEMENT.md` and `02-PRD.md` for the full problem and acceptance criteria.

## Lifecycle evidence

| Stage | Evidence / artifact | Current state |
| --- | --- | --- |
| Understand | `01-PROBLEM-STATEMENT.md`, `02-PRD.md`, `03-SYSTEM-ARCHITECTURE.md`, `04-DATABASE-DESIGN.md`, `05-USER-FLOWS.md`, `06-DEVELOPMENT-ROADMAP.md`, `07-RISKS-AND-SECURITY.md`, `09-UI-UX-DESIGN.md` | Read; initial repo contained a frontend dashboard only, no API or persistence. |
| Define | `02-PRD.md` functional requirements FR-01–FR-09 and release acceptance | Defined in product docs; provider/hosting/retention choices remain explicit decisions. |
| Plan | `06-DEVELOPMENT-ROADMAP.md` milestones 0–6 | Vertical slices; auth, resume, jobs/applications, AI, polish, then deployment. |
| Design | `03-SYSTEM-ARCHITECTURE.md`, `04-DATABASE-DESIGN.md`, `09-UI-UX-DESIGN.md` | Modular monolith and UX states documented. |
| Build | `backend/src/server.ts`, `backend/src/domain.ts`, frontend `AuthPage`, `WorkspacePages`, API client, dashboard and app shell | Local MVP implementation is present: auth, resume, jobs, applications, dashboard, AI endpoint adapters and account deletion. |
| Test | Command/results below | API type build, 3 domain tests and frontend production build pass. Live-service and browser E2E remain unverified. |
| Deploy | Deployment evidence | Not performed; no hosting configuration or production credentials. |
| Automate | CI/secret/dependency/backup evidence | Not configured or verified yet. |

## Local checks

| Date (UTC) | Command | Result |
| --- | --- | --- |
| 2026-12-31 | `cd frontend && npm run build` | Passed before the current edit set. |
| 2026-12-31 | `cd frontend && npm run build` | Passed after dashboard empty-state and identity changes. |
| 2026-12-31 | `git diff --check` | Passed; Git printed only line-ending normalization warnings. |
| 2026-12-31 | `npm run build:api` | Passed after API and route changes. |
| 2026-12-31 | `npm run test:api` | Passed: 3 tests for allowed/terminal application transitions and resume/job source-version freshness. |
| 2026-12-31 | `cd frontend && npm run build` | Passed after auth, API-backed dashboard, resume, job, application and settings screens. |

## Models and tools

- Coding model: Codex session model; exact model identifier is not exposed to this repository task, so it is not guessed.
- Reasoning effort: not exposed to the task, so not guessed.
- Tools used: repository shell, TypeScript/Vite build, Git diff checks.
- External AI model: not configured or called. The challenge's OpenAI branding is not treated as evidence of an API key or chosen deployment model.

## Known gaps before release

- Implement and verify all API vertical slices and frontend/API integration.
- Select a specific OpenAI model and review provider data terms before real resume processing.
- Select production private storage, hosting/region, backup expiry, and an approved retention policy.
- Run security, integration, end-to-end, accessibility, dependency and secret checks; record real results.
- Deploy a runnable release and record health, smoke, restore and rollback evidence.
- Add durable retry scheduling for account cleanup and shared durable AI quota/in-flight request coalescing before multi-instance production.
- Add database-backed route/ownership tests, PDF fixture tests, browser E2E, keyboard/mobile review, and a CI workflow.
