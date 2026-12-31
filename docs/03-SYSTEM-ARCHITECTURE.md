# SmartApply AI — System Architecture

## Architecture decision

Use one repository and a modular monolith with three runtime parts: a Next.js App Router frontend in TypeScript, a Python FastAPI JSON API, and MySQL. Next.js renders the web experience and calls FastAPI; FastAPI owns auth, validation, business rules, AI provider calls, private file operations, and persistence. MySQL is the system of record. Resume originals live in a private storage boundary outside public assets.

```mermaid
flowchart LR
  User[Job seeker] --> Web[Next.js App Router / React / TypeScript]
  Web -->|HTTPS JSON; HttpOnly session + CSRF| API[FastAPI modular monolith]
  API --> Auth[Auth and ownership]
  API --> Domain[Resume, jobs, applications, dashboard]
  Domain --> DB[(MySQL)]
  Domain --> Files[Private resume storage]
  Domain --> AI[Server-only AI adapter]
  AI --> Provider[Configured LLM provider]
```

## Responsibilities

- **Next.js web:** pages/layouts, accessible forms and states, route experience, API client, and presentation only. Do not put provider keys or private business rules in browser code.
- **FastAPI boundary:** versioned REST API, session verification, CSRF/origin checks, Pydantic validation, request/upload limits, safe errors, and rate limiting.
- **Auth module:** registration, login/logout, session issue/validation, and account deletion state.
- **Resume module:** PDF validation, text extraction, private storage lifecycle, analysis requests, and source-version invalidation.
- **Jobs/applications modules:** manual job CRUD, separate application records, allowed status transitions, match and interview preparation.
- **AI adapter:** provider-neutral typed operations, bounded prompts, timeout/retry policy, output validation, metadata, and safe error mapping.
- **Persistence:** SQLAlchemy 2.x models and sessions, MySQL transactions/constraints, Alembic migrations, owner-scoped repository methods.

## Repository layout target

```text
web/                      Next.js App Router + TypeScript
  app/                    routes and layouts
  components/             shared accessible UI
  lib/                    API client and DTOs
api/                      Python/FastAPI
  app/api/                versioned routers
  app/core/               settings, security, errors
  app/db/                 SQLAlchemy engine/session/base
  app/models/             SQL tables
  app/schemas/            Pydantic request/response DTOs
  app/services/           domain and AI adapter logic
  tests/                  focused API/domain tests
  alembic/                schema migrations
docs/                     product, design, security, evidence
```

The existing `frontend/` and `backend/` are the legacy implementation baseline. The new `web/` and `api/` directories hold the target stack during migration. Keep the legacy code until feature parity is reviewed; do not maintain two competing production APIs after cutover.

## API contract

Prefix all endpoints with `/api/v1`. Core resources: `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/csrf`, `/me`; `/account` and `/account/deletion-status`; `/resumes` and `/resumes/{id}/analyze`; `/jobs`, `/jobs/{id}`, `/jobs/{id}/match`, `/jobs/{id}/interview-questions`; `/applications`, `/applications/{id}`; `/dashboard/summary`.

Success envelope: `{ "data": ..., "meta": { "requestId": "..." } }`. Error envelope: `{ "error": { "code": "STABLE_CODE", "message": "Safe message", "details": [], "requestId": "..." } }`. Never expose stack traces, provider payloads, SQL details, secrets, or private text. Malformed, missing, and foreign resource IDs return the same `404 NOT_FOUND`. Lists use owner-scoped cursor pagination, default 20 and maximum 100.

## Authentication and browser boundary

- Use an opaque random session identifier in a `Secure`, `HttpOnly`, `SameSite=Lax`, `Path=/`, no-Domain cookie; store only a hash of the session token with expiry/revocation metadata. Session duration and production domain must be configured before release.
- For cookie-authenticated state changes require a signed or session-bound CSRF token echoed in a request header, and validate the exact configured `Origin`. SameSite is defense in depth.
- Next.js may use a same-origin rewrite/proxy to FastAPI for local/deployment ergonomics; it must not weaken API auth or turn private routes into publicly cached content.
- Passwords use a maintained password-hashing scheme (Argon2id preferred; bcrypt acceptable with appropriate work factor). Generic login errors avoid account enumeration.
- No password reset or email verification is promised in beta.

## AI and freshness

Domain services call `analyze_resume`, `match_resume_to_job`, or `generate_interview_questions`. The adapter sends minimized text server-to-server, treats resume/job content as untrusted, uses strict output schemas, and stores only validated results plus model/provider/time/source metadata. Retry at most once on transient provider/network failures; no retry for invalid input/output. Count the user operation once. Coalesce identical in-flight operations where practical. Currentness requires matching resume ID/text version and job description version. On mismatch, mark stale and do not present as current.

## Request and data flow

1. Browser submits a bounded request to the API over TLS.
2. API validates Origin/CSRF/session, derives owner ID, then validates the request.
3. Domain service performs owner-scoped reads and applies business rules.
4. MySQL transaction persists relational changes; validated resume bytes go to private storage.
5. Optional AI call receives only relevant text; validated output is persisted with source versions.
6. API returns minimal DTOs. Logs contain request IDs and operational facts only, never credentials, resume/job/note text, or provider payloads.

## Local development and deployment

Local development uses environment variables, a local MySQL service (Docker Compose is the planned path), and private local resume storage outside `frontend/public`. Production requires TLS, managed secrets, restricted MySQL access, private object storage, backups/restore evidence, health checks, redacted logs, and an explicitly configured frontend origin. Provider, hosting, region, budget, retention and backup expiry are undecided; see `DECISIONS.md`.
