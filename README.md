# SmartApply AI

SmartApply AI is a private job-search workspace for a single applicant. The MVP keeps saved jobs separate from applications and labels generated guidance as fallible.

## Stack

- React, TypeScript, Vite and Tailwind CSS frontend (`frontend/`)
- Express and TypeScript API (`backend/`)
- MongoDB through Mongoose
- PDF-only resume processing with private local storage in development
- Optional OpenAI server-side adapter for resume analysis, match feedback and interview practice

## Run locally

1. Install Node.js 24 or a compatible current Node release.
2. Start MongoDB. If Docker is available, run `docker compose up -d mongodb`.
3. Copy `.env.example` to `.env` and set two distinct random secrets, each at least 32 characters. Keep `GLOBAL_AI_ENABLED=false` until provider terms/model are selected and an API key is configured.
4. In one terminal, run `npm run dev:api` from the repository root.
5. In another terminal, run `npm run dev` from `frontend/` and open the displayed local URL.

The Vite dev server proxies `/api` to `http://localhost:4000`. Session cookies use the `Secure` attribute and the `__Host-` prefix; use a browser that treats localhost as a secure context. Do not deploy this development setup as production infrastructure.

## Checks

```powershell
npm run build:api
npm run test:api
cd frontend
npm run build
```

The API tests cover status transitions and source-version freshness. They do not replace database-backed integration, browser end-to-end, security, upload-fixture, accessibility, or deployment checks.

## API

All endpoints are under `/api/v1`. JSON success responses use `{ data, meta }`; failures use `{ error }`. The server provides auth, resume, jobs, applications, dashboard summary, AI operations and account deletion routes. See `docs/03-SYSTEM-ARCHITECTURE.md` for the proposed contract.

## Release decisions and limitations

Production hosting/region, MongoDB and private object storage providers, backup expiry, data retention, exact AI model, provider data terms and global cost budget must be selected before release. The current API uses in-process AI rate counters and local private file storage; multi-instance production needs shared durable quota enforcement and managed private storage. AI request coalescing is not yet implemented. The API has not been tested against a live MongoDB, an OpenAI account, browser E2E flows, or a deployed environment.

The account-deletion endpoint retries cleanup when its status is polled; a durable scheduled retry worker and published backup-retention policy remain release work. Email verification, password reset, OCR, reminders, scraping and auto-apply are outside the limited beta.

## Project guidance

See [AGENTS.md](AGENTS.md), [the PRD](docs/02-PRD.md), [the roadmap](docs/06-DEVELOPMENT-ROADMAP.md), [decisions](docs/DECISIONS.md), and [Codex evidence pack](docs/CODEX-EVIDENCE-PACK.md).
