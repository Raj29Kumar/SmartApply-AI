# SmartApply AI — User Flows

## First use and core workflow

```mermaid
flowchart TD
  Start([Open app]) --> Auth{Has account?}
  Auth -- No --> Register[Register with email and password]
  Auth -- Yes --> Login[Log in]
  Register --> Home[Dashboard / onboarding empty state]
  Login --> Home
  Home --> Resume{Resume available?}
  Resume -- No --> Upload[Choose resume file]
  Upload --> Validate{Valid PDF, max 5 MB, extractable text?}
  Validate -- No --> Explain[Show clear PDF error; OCR unavailable]
  Explain --> Upload
  Validate -- Yes --> Analyze[Extract text and request AI analysis]
  Analyze --> Analysis{Provider result valid?}
  Analysis -- No --> Retry[Explain failure; allow retry]
  Retry --> Analyze
  Analysis -- Yes --> Review[Review summary, strengths and gaps]
  Resume -- Yes --> Review
  Review --> AddJob[Enter company, role, description, optional URL]
  AddJob --> SaveJob[Save job]
  SaveJob --> Match[Request match feedback]
  Match --> Track[Create/update application status and notes]
  Track --> Practice[Generate interview questions]
  Practice --> Dashboard[Return to dashboard summary]
```

## Authentication flow

1. User submits email/password over TLS.
2. API validates input and returns a generic credential error on failure.
3. On success, API issues a JWT with 15-minute expiry in `__Host-smartapply_session`: HttpOnly, Secure in deployed environments (localhost exception for development), SameSite=Lax, Path=/, no Domain. There is no refresh token in limited beta; expiry requires login.
4. Protected UI requests include the cookie; API middleware validates the JWT and derives `ownerId`. `/auth/csrf` sets a separate signed, non-HttpOnly CSRF cookie and returns its token; state-changing requests echo it in `X-CSRF-Token`. API validates signature, equality, and configured `Origin`.
5. Logout clears the cookie using matching attributes. A copied token may remain valid until its 15-minute expiry; do not describe logout as immediate server-side token revocation. Signing secrets remain server-side.

Password reset and email verification are not part of the limited beta. Disclose this before registration; do not imply self-service recovery.

## Add job and match flow

User enters company, role, description and optional source URL. Client provides immediate feedback; API revalidates and persists an owner-scoped saved job. Saving a job does not create a tracked application. User may separately start tracking after applying; this creates an application at `applied`, sets `appliedAt` to the chosen date or today, and allows transitions `applied` → `interviewing`, `offer`, `rejected`, `withdrawn`; `interviewing` → `offer`, `rejected`, `withdrawn`. Terminal statuses cannot transition further in MVP. Later status changes preserve `appliedAt`.

Match uses the current resume text and job description versions. Persist source versions with a valid result; if either source changes, show the result as stale and do not present it as current. AI operations have at most one automatic retry after the initial attempt for transient failures, per-user limits of 3 per minute and 10 per hour, plus a configurable global cost guard. Each user-requested operation counts once; its automatic retry is part of that operation. Coalesce identical in-flight requests for the same user and source versions. On failure retain the saved job and offer a user-initiated retry within limits.

## Track application flow

From a saved job, user explicitly starts tracking after applying or opens an existing tracked application. User updates status, notes and dates. `nextActionAt` is a date only; no scheduled reminder is sent. API verifies job and application ownership. Dashboard counts distinguish saved jobs from tracked application statuses.

## Interview practice flow

User selects a saved job and requests questions. The API checks ownership, sends bounded role and resume context to the AI adapter, validates the result and displays the questions as practice prompts. Regeneration replaces the previous question result. A changed source marks existing questions stale and they are not displayed as current. Provider failure leaves the user on the role page with a retry path.

## Account and resume deletion flow

User initiates deletion from an authenticated settings area. Show scope, require deliberate confirmation, and explain backup expiry policy. API marks deletion pending and blocks normal access. Idempotent cleanup removes private resume objects and owned database records; missing objects count as already deleted, failures remain pending and are retried. Show “Deletion pending” until private-file cleanup succeeds, then “Deletion complete” and clear the cookie. Backups expire on the published schedule and are not synchronously rewritten. The exact backup retention period remains an open policy decision.

## Interaction states

Every primary screen needs loading, success, empty and recoverable error states. Keep user-entered form data on transient network/provider errors. Do not imply a future follow-up is scheduled merely because a next-action date is recorded.
