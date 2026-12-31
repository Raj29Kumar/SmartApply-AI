# SmartApply AI

SmartApply AI is a private job-search workspace for an individual applicant. It organizes a resume, manually saved roles, application progress, match suggestions, and interview practice. Users apply on employer sites themselves; this product does not scrape job boards or submit applications.

## Target stack

- Web: Next.js App Router, React, TypeScript
- API: Python, FastAPI
- Database: MySQL with SQLAlchemy and Alembic
- Resume originals: private storage, outside public web assets
- Optional AI: server-only provider adapter, disabled until provider/model and data terms are approved

## Current implementation status

The existing `frontend/` and `backend/` folders are the earlier React/Vite + Express/TypeScript + MongoDB implementation. The target stack is being added in `web/` and `api/`; migration is in progress. Follow `docs/06-DEVELOPMENT-ROADMAP.md` in order. Stage 1 is documented; Stage 2 is the local foundation.

## Product scope

MVP includes account access, one text-based PDF resume (5 MB maximum), manual job capture, separate application tracking, dashboard counts, optional advisory AI match/interview guidance, and deletion controls. Password reset/email verification, OCR, reminders, scraping, and automatic external applications are out of scope.

## Project documentation

- [Problem statement](docs/01-PROBLEM-STATEMENT.md)
- [Product requirements](docs/02-PRD.md)
- [System architecture](docs/03-SYSTEM-ARCHITECTURE.md)
- [Database design](docs/04-DATABASE-DESIGN.md)
- [User flows](docs/05-USER-FLOWS.md)
- [Step-by-step roadmap](docs/06-DEVELOPMENT-ROADMAP.md)
- [Risks and security](docs/07-RISKS-AND-SECURITY.md)
- [Codex lifecycle workflow](docs/08-CODEX-WORKFLOW.md)
- [UI/UX design](docs/09-UI-UX-DESIGN.md)
- [Open decisions](docs/DECISIONS.md)
- [Evidence pack](docs/CODEX-EVIDENCE-PACK.md)

## Local setup

Target-stack local setup (requires Node.js 20.9+, Python 3.10+, and Docker Compose):

1. Copy `.env.example` to `.env` and keep it local.
2. Start MySQL with `docker compose up -d mysql`.
3. In `api/`, create/activate a virtual environment, install `requirements.txt`, then run `alembic upgrade head` and `uvicorn app.main:app --reload --port 8000`.
4. In `web/`, install dependencies with npm and run `npm run dev`.
5. Open `http://localhost:3000`; API health is at `http://localhost:8000/api/v1/health`.

The current machine used for this task has no Docker command or target Python packages, so this setup has not yet been run here. Do not deploy the earlier runtime as the target release.
