# SmartApply AI — User Flows

## End-to-end MVP journey

```mermaid
flowchart TD
  A[Open SmartApply AI] --> B{Signed in?}
  B -- No --> C[Register or log in]
  B -- Yes --> D[Dashboard]
  C --> D
  D --> E[Upload one text-based PDF resume]
  E --> F{Valid PDF, under 5 MB, text extractable?}
  F -- No --> G[Show clear correction; retain workspace]
  F -- Yes --> H[Resume saved privately]
  H --> I[Optional AI resume summary]
  D --> J[Manually save a job]
  J --> K[Optional AI match guidance]
  K --> L[User applies on employer site]
  L --> M[User explicitly starts application tracking]
  M --> N[Update status, notes, next-action date]
  N --> O[Optional interview questions]
  O --> D
```

## Key flows

### First visit and account

Unauthenticated visitor lands on Login/Register. Registration shows the beta recovery limitation and AI-data disclosure before submission. Successful authentication opens Dashboard. Invalid credentials show one generic error. Expired session returns the user to Login while preserving no secret in browser storage.

### Resume upload and analysis

User selects or replaces one PDF. API enforces 5 MB, file count, MIME, `.pdf` extension, `%PDF-` signature, parse success, and non-empty extracted text. Scanned-only PDFs get an OCR-not-supported message. File bytes are stored privately using an opaque key. Successful upload invalidates old resume-derived AI results. Analysis is user-triggered, clearly labeled AI-generated, and can fail without losing the resume.

### Saved job and match

User manually enters company, role, description, optional source URL. Save creates only a job. User may edit/delete it or ask for match guidance if a resume exists. AI result is advisory, source-versioned, and stale after resume or job description changes. There is no scrape or auto-fill behavior.

### Application tracking

User applies outside this product. Only after that action, they click “I applied / Start tracking.” This creates a distinct application record in `applied`. User can update valid statuses, notes, and a date-only next action. The UI states that no reminder is sent. `appliedAt` is preserved.

### Interview practice

With a saved job and resume, user requests 5–10 role-specific practice questions. Output is a prompt list, not model-written answers or a score. Regeneration replaces prior questions. Failures leave the user’s job/resume intact.

### Deletion

User confirms resume or account deletion. Resume deletion removes the private file and record, with retryable cleanup status if storage fails. Account deletion transitions to pending, blocks ordinary routes, retries safely, and reports complete only after cleanup succeeds. No retention duration is claimed before policy approval.

## State and navigation rules

- Dashboard cards link to Resume, Jobs, Applications, Match, and Interview Practice.
- Each async action has idle/loading/success/error states. Error text is safe and actionable; inputs remain available for retry.
- Empty states provide one direct next action.
- Missing and foreign IDs show the same not-found experience.
- Navigation and forms work on narrow screens and with keyboard only.
