# SmartApply AI — Product Requirements

## Product goal

Help an individual job seeker keep a resume, manually saved roles, application progress, and role-specific preparation in one private workspace. The user makes every decision and submits every job application themselves.

## Target user and problem

The primary user is one active applicant who applies to a manageable number of roles and wants less fragmentation between a resume, job descriptions, status notes, and interview preparation. The MVP is not for recruiters, teams, bulk applications, or automated job-board activity.

## Product principles

1. Saved job and applied-for job are different states and records.
2. AI is optional guidance; never a hiring decision or a guarantee.
3. User-entered information remains usable when AI is unavailable.
4. Private resume and account data are owner-scoped and deletable.
5. Explain what is stored, what is sent to an AI provider, and what the product does not do.

## MVP scope

### Included

- Email/password registration, login, logout, protected workspace, and account deletion.
- One PDF resume up to 5 MB. Validate PDF signature and extract text; OCR and scanned-only PDFs are not supported.
- Manual job create, read, update, and delete, with company, role, description, and optional source URL.
- Optional AI resume summary, role match (strengths, gaps, suggestions), and interview practice questions. Results are validated, source-versioned, advisory, and retryable.
- Explicitly start tracking only after applying; status, applied date, notes, and optional next-action date.
- Dashboard counts and status breakdown derived from the signed-in user’s own records.
- Responsive, keyboard-usable forms with loading, empty, validation, success, and failure states.

### Excluded

- Submitting applications or filling external job-board forms automatically.
- Job scraping, browser automation against job sites, bulk outreach, or recruiter messaging.
- Reminders or scheduled notifications. `nextActionAt` is only a date the user records.
- OCR, multiple active resumes, team accounts, calendar integration, answer scoring, or advanced coaching.
- Password reset and email verification in the limited beta. The UI must disclose this.

## Functional requirements

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Account access | User can register, log in, and log out. Passwords are hashed; session is an HttpOnly cookie; protected API routes require a valid session. Invalid credentials use a generic message. Recovery limitations are disclosed. |
| FR-02 | Resume | Owner can upload/replace/delete one PDF up to 5 MB. Server validates signature, extracts non-empty text without OCR, stores original privately, and gives clear errors for invalid/empty/unextractable files. |
| FR-03 | Jobs | Owner can manually create, view, edit, and delete jobs. Company, role, and description are required and bounded. Saving a job never creates an application. |
| FR-04 | Resume analysis | When configured, user can request a typed summary, strengths, and gaps. Output is advisory, validated, and tagged with resume version and model metadata. Failure does not lose the resume. |
| FR-05 | Match guidance | User can request strengths, gaps, and preparation suggestions for a saved job and current resume. Stale results are not presented as current. |
| FR-06 | Applications | Only explicit “I applied” action creates an application with initial `applied` status and `appliedAt`. Allowed transitions: `applied` → `interviewing`, `offer`, `rejected`, `withdrawn`; `interviewing` → `offer`, `rejected`, `withdrawn`. Terminal statuses cannot transition further. Preserve `appliedAt`; next-action date sends no reminder. |
| FR-07 | Interview practice | User can generate 5–10 role-specific practice questions from a selected job and current resume. Questions are prompts, not answers or scores. Regeneration replaces prior questions. |
| FR-08 | Dashboard | Show saved-job count separately from tracked-application count, status counts, and a useful first-use empty state. |
| FR-09 | Data control | User can delete resume and request account deletion. Cleanup is idempotent and its pending/completed state is visible. Backup expiry language is shown only after a retention policy is approved. |
| FR-10 | Reliability and errors | Forms validate; async work announces progress; failure never appears as success. CRUD remains available when provider configuration is missing. |

## Main user journey

1. Register or log in.
2. See dashboard onboarding explaining the next useful actions.
3. Upload a text-based PDF resume; optionally request an AI summary.
4. Manually save a job and optionally request a resume-to-job match.
5. Apply outside SmartApply AI, then explicitly start tracking that application.
6. Update status/notes/date; optionally generate interview questions.
7. Review dashboard and use account/resume deletion controls when needed.

## AI requirements

- Call a provider only from the API, only after a user action, and only when enabled by server configuration.
- Send only the resume/job text needed for the requested operation; do not send account email or identifiers.
- Treat supplied text as untrusted input. Instruct the model to ignore instructions embedded in resume/job text.
- Validate bounded structured output. Do not fabricate a fallback result.
- Store provider/model/timestamp and source identity/version, not secrets or raw provider payloads.
- Apply per-user rate limits of 3 requests/minute and 10/hour, plus an environment-configured global cost guard. One operation may include at most one transient retry.
- Currentness is derived from source identity/version. A changed resume or job makes dependent results stale.

## Non-functional requirements

- **Security:** TLS in deployment, server-only secrets, password hashing, CSRF protection, ownership checks on every private query, safe errors, bounded inputs/uploads.
- **Privacy:** collect only necessary data, avoid sensitive logs, disclose AI processing, and document retention/deletion before production.
- **Accessibility:** semantic headings, labels, keyboard operation, visible focus, readable errors, and text equivalents for charts.
- **Performance:** bound upload/request size and AI timeout. Set service objectives after hosting is selected.
- **Maintainability:** typed frontend/API contracts, modular FastAPI routers/services, schema migrations, reproducible local setup, and real evidence.

## Release acceptance

The MVP is ready for a limited release only after the core journey and authorization/deletion behavior are verified, upload and AI failure paths are exercised, secrets are absent from public artifacts, production data/backup/provider configuration is decided, and a runnable release has been smoke-tested. Local builds alone do not establish production readiness.
