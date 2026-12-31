# SmartApply AI — Product Requirements

## Product goal

Deliver a working, secure first release for an individual job seeker: register, add a resume, save a job, review a resume-to-job analysis, track the application, and generate interview practice questions.

## MVP boundaries

Included: email/password registration, login, logout and protected routes using a JWT in an HttpOnly cookie; one PDF resume workflow (maximum 5 MB) with validation, text extraction and AI summary; manual job entry; AI match feedback (strengths, gaps and preparation suggestions); separate saved jobs and tracked applications with status, notes and dates; role-specific interview question generation; a simple dashboard with counts/status breakdown; loading, empty, validation and AI failure states. Password reset and email verification are deferred for the limited beta and must not be represented as available account recovery.

Explicitly excluded from MVP: reminders (including scheduled delivery), OCR, job-board scraping, auto-apply, multiple-resume management, advanced interview coaching or answer scoring, calendar integrations, team features, advanced analytics, and background job infrastructure absent demonstrated need. `nextActionAt` is a date recorded for the user; no reminder is sent. A basic first iteration of answer feedback is not part of this MVP.

## Personas

**Active applicant:** wants to keep job details and application progress in one place.

**Career changer:** wants to identify role requirements that are not evident in their resume and plan preparation.

## Functional requirements

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Account access | User can register, log in and log out using a JWT in an HttpOnly cookie. Protected API and UI routes require a valid session. Invalid credentials receive a generic error. Password reset and email verification are not available in the limited beta; the UI must not imply otherwise. |
| FR-02 | Resume upload and analysis | Authenticated user can upload one PDF of at most 5 MB. API validates PDF content, extracts non-empty text without OCR, stores the original privately, and presents a structured analysis or a clear error for malformed, empty, unsupported or unextractable PDFs. |
| FR-03 | Job capture | User can create and edit a manually entered job with company, role, description and optional source URL. Required fields are validated. |
| FR-04 | Match feedback | User can request strengths, gaps and preparation suggestions for a saved job and their resume. Output is tied to the relevant records, labeled AI-generated, and can be retried after provider failure. |
| FR-05 | Application tracking | Saved jobs are not applications until the user explicitly starts tracking. A tracked application begins at `applied`; allowed transitions are `applied` to `interviewing`, `offer`, `rejected` or `withdrawn`, and `interviewing` to `offer`, `rejected` or `withdrawn`. `offer`, `rejected` and `withdrawn` are terminal in MVP. Set `appliedAt` when tracking begins; preserve it on later status changes. `nextActionAt` is a date only and sends no reminder. Only the owner can access or change records. |
| FR-06 | Interview practice | User can request questions using a selected job and resume context. Questions are displayed as practice prompts, with provider failure handled clearly. |
| FR-07 | Dashboard | User sees counts and a status breakdown derived from their own applications. Empty state explains how to start. |
| FR-08 | Errors and feedback | Forms expose validation messages; asynchronous work exposes progress; failures do not silently appear as successful results. |
| FR-09 | Data control | User can delete a resume and request account deletion. Deletion is idempotent, has visible pending/completed status, retries private-file cleanup, and explains that encrypted backups expire under the published retention period. |

## User stories

- As a job seeker, I can create an account so my workspace is private.
- As a job seeker, I can upload my resume and review a concise analysis.
- As a job seeker, I can save a role and see how my experience relates to its requirements.
- As a job seeker, I can record application progress and notes.
- As a job seeker, I can practice questions tailored to a role.
- As a job seeker, I can see a quick summary of my search and remove my personal data.

## Non-functional requirements

- **Security:** TLS in deployment; secrets only in server-side environment/secret store; password hashing; authorization on every owned resource; input and upload validation; safe error responses; dependency and configuration review.
- **Privacy:** collect only needed data, explain third-party AI processing, avoid logging resume contents, define retention/deletion, and avoid sending unnecessary identifying data to the LLM.
- **Reliability:** provider timeouts and errors produce a recoverable state; core CRUD remains usable when AI is unavailable.
- **Performance:** ordinary CRUD should feel responsive; cap upload size and request duration; AI calls have explicit timeouts. Set numeric service objectives after hosting/provider selection.
- **Accessibility and usability:** keyboard-accessible controls, labels and readable validation; responsive layouts; clear empty/loading/error states.
- **Maintainability:** typed API boundaries, modular backend domains, centralized validation/error handling, documented environment configuration, and reproducible deployment.

## AI behavior

Use a server-side provider adapter with typed operations for resume analysis, job matching and interview question generation. Validate and bound inputs and outputs; use structured response schemas where supported and validate again in the application. Treat resume/job text as untrusted data, instruct the model not to follow embedded instructions, and never use model output to make employment decisions. Store provider/model metadata and timestamps with results, not secrets. Avoid sending email or account identifiers. If provider output is invalid, unavailable, or times out, show a retryable error and preserve user-entered data.

AI calls have a bounded policy: one initial attempt plus at most one automatic retry for transient provider/network failures; no automatic retry for invalid user input or invalid structured output. A user may initiate a new request after invalid output, within the rate limit. Count each user-requested operation once toward limits of 10 per hour and 3 per minute; the automatic retry is part of that operation. Apply a configurable global cost guard. Coalesce an identical in-flight operation for the same user and source versions; a completed result may be reused only while its source versions still match. Interview question regeneration replaces the previous question result for that job in MVP.

## Out of scope and future scope

Future candidates, subject to evidence: multiple resume versions, richer answer practice and feedback, reminders/calendar, expanded analytics, background processing, and additional providers. Job scraping, auto-apply, team workflows, and hiring decisions are not MVP commitments.

## Release acceptance

The MVP is ready for a limited release when the core workflow passes end-to-end checks; authorization and deletion behavior are verified; upload and AI failure paths are exercised; secrets are absent from client bundles and repository history; production configuration and backup/restore procedures are documented; and known limitations are visible to users.

## Limited beta account recovery

Email verification and password reset are deferred. The limited beta must disclose this before account creation and provide no UI wording that implies self-service recovery. Before broad production release, decide and implement an appropriate recovery path; that decision is outside the current MVP scope.
