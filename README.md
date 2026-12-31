# SmartApply AI

SmartApply AI is a private job-search workspace for an individual applicant. It organizes a resume, manually saved roles, application progress, match suggestions, and interview practice. Users apply on employer sites themselves; this product does not scrape job boards or submit applications.

## Target stack

- Web: Next.js App Router, React, TypeScript
- API: Python, FastAPI
- Database: MySQL with SQLAlchemy and Alembic
- Resume originals: private storage, outside public web assets
- Optional AI: server-only provider adapter, disabled until provider/model and data terms are approved

## Current implementation status

The existing runtime is still the earlier React/Vite + Express/TypeScript + MongoDB implementation. The target architecture and requirements are documented; migration has not started. Follow `docs/06-DEVELOPMENT-ROADMAP.md` in order. Stage 1 is the documentation baseline; Stage 2 begins the runtime migration.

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

The target-stack setup commands will be added in Stage 2 after Next.js, FastAPI, MySQL, environment templates, and migrations are implemented. Do not use the old runtime as a production deployment.
