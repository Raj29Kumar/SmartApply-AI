# Codex Build Challenge — Evidence Pack

This record separates actual work from planned work. It contains no user resume, credentials, tokens, provider payload, or fabricated telemetry.

## Project

- Repository/project: SmartApply AI.
- Goal: private job-search workspace; user submits applications externally; AI guidance is optional and advisory.
- Target stack: React + Vite + TypeScript + Tailwind, FastAPI + Python, MySQL, SQLAlchemy/Alembic, private resume storage.

## Agreed phases

| Phase | Evidence | State |
|---|---|---|
| 1. Documentation | `docs/01`–`09`, `DECISIONS.md`, `AGENTS.md`, README | Complete: product requirements, limits, user flow, data, security and phase plan align. |
| 2A. UI/UX design | `docs/09-UI-UX-DESIGN.md` | Complete design baseline for Login/Register, Dashboard, Resume, Jobs/Applications, Match, Interview Prep, and Settings. |
| 2B. Frontend | Existing `frontend/` React/Vite app | Complete UI implementation for all designed pages; production build passed. API replacement remains Phase 3 work. |
| 3. Backend | `api/` FastAPI foundation | In progress: config, health endpoint, SQLAlchemy session, Alembic baseline and identity/auth draft. MySQL service not available locally. |
| 4. AI | Provider adapter | Not started; provider/model/data terms/budget remain open. |
| 5. Test and deploy | CI, test and deployment artifacts | Not started for target stack; no live URL claimed. |

## Commands actually run in this work

| Command | Outcome |
|---|---|
| `node --version` | `v24.19.0` |
| `python --version` | `Python 3.14.7` |
| `npm run build` from `frontend/` | Passed after dashboard retry-state update; Vite production bundle generated. |
| `python -m venv api/.venv` and `pip install -r api/requirements.txt` | Installed FastAPI, SQLAlchemy, PyMySQL, Pydantic Settings, Alembic, Uvicorn and dependencies. Later auth added `argon2-cffi`; install/verification remains pending. |
| `api/.venv/Scripts/python -m compileall -q api/app api/alembic` | Passed before auth additions; rerun after those changes. |
| `api/.venv/Scripts/alembic -c api/alembic.ini upgrade head --sql` from repo root | Failed because Alembic paths are relative to the `api/` working directory. |
| `.venv/Scripts/alembic upgrade head --sql` from `api/` | Passed for the initial baseline revision before identity migration was added. Rerun after migration changes. |
| `.venv/Scripts/python -c "from app.main import app; print(app.title, len(app.routes))"` from `api/` | Passed before auth routes were added. Rerun after migration changes. |

## Challenge lifecycle evidence

| Stage | Evidence/state |
|---|---|
| Understand | Problem, audience, product requirements and limitations documented. |
| Plan | Agreed five-phase sequence plus exit criteria in `docs/06-DEVELOPMENT-ROADMAP.md`. |
| Build | Existing Vite app; FastAPI foundation being assembled in `api/`. |
| Test | Target frontend/backend checks not yet complete. Only commands above are claimed. |
| Review | UI/security requirements documented; implementation review still needed. |
| Document | Phase 1 and Phase 2A docs complete. |
| Ship | No deployment or runnable release verified. |
| Automate | Target-stack CI not configured. |

## Tool/model detail and next evidence

- Session model/reasoning-effort identifiers and total token counts are not exposed as verified project telemetry and are not guessed.
- No external AI provider call, MySQL integration, deployment, backup restore, or production security review is claimed.
- Next: complete Phase 2B page alignment and frontend production build; then install the added Python security dependency, apply identity migration against MySQL, and verify auth/CSRF.
