# SmartApply AI — Database Design

## Data model principles

MongoDB is the system of record for accounts, jobs, application state and validated AI results. Store private resume objects outside MongoDB and keep only storage metadata and extracted text needed by the product. Every owned document has an `ownerId`; every read/update/delete filters by the authenticated owner. Use UTC dates and schema validation in both the API and persistence layer.

## Collections

### `users`

```text
_id: ObjectId
email: string (normalized lowercase, unique)
passwordHash: string
displayName: string (optional)
deletionState: enum (active, pendingCleanup, complete) [internal; omit from normal responses]
deletionRequestedAt: Date | null
createdAt: Date
updatedAt: Date
```

Never store a plaintext password. Do not include password hash in API DTOs or logs.

### `resumes`

```text
_id: ObjectId
ownerId: ObjectId -> users._id
originalName: string (sanitized display name)
mediaType: application/pdf (MVP only)
sizeBytes: number
storageKey: string (opaque private key; never a public URL)
text: string (extracted text; access restricted)
textVersion: number (incremented whenever extracted text changes)
analysis: { summary: string, strengths: string[], gaps: string[], generatedAt: Date,
            sourceTextVersion: number, provider: string, model: string } | null
createdAt: Date
updatedAt: Date
```

MVP supports exactly one active resume per user. Replacing/deleting a resume removes its old private object. Increment `textVersion` whenever extracted text changes. An analysis is current only when its `sourceTextVersion` matches; otherwise it is stale and must not be presented as current. Do not persist raw provider request/response payloads by default.

### `jobs`

```text
_id: ObjectId
ownerId: ObjectId -> users._id
company: string
role: string
description: string
descriptionVersion: number (incremented whenever description changes)
sourceUrl: string | null
match: { strengths: string[], gaps: string[], suggestions: string[],
         generatedAt: Date, sourceResumeId: ObjectId, sourceTextVersion: number,
         sourceDescriptionVersion: number, provider: string, model: string } | null
interviewQuestions: { questions: string[], generatedAt: Date,
                      sourceResumeId: ObjectId, sourceTextVersion: number,
                      sourceDescriptionVersion: number, provider: string, model: string } | null
createdAt: Date
updatedAt: Date
```

### `applications`

```text
_id: ObjectId
ownerId: ObjectId -> users._id
jobId: ObjectId -> jobs._id
status: enum (applied, interviewing, offer, rejected, withdrawn)
notes: string (bounded; user-entered)
appliedAt: Date | null
nextActionAt: Date | null
createdAt: Date
updatedAt: Date
```

Application references a job; it also has `ownerId` for efficient authorization and queries. Enforce that the referenced job belongs to the same owner on create/update. One application per job per owner in the MVP.

## Saved jobs and tracked applications

A `jobs` document means the user saved role details; it does not imply application. A tracked application is a separate `applications` document created only when the user explicitly starts tracking after applying; initial status is `applied`, and `appliedAt` is the user-selected date or current UTC date if omitted. Later status changes preserve `appliedAt`. Allowed transitions: `applied` → `interviewing`, `offer`, `rejected`, or `withdrawn`; `interviewing` → `offer`, `rejected`, or `withdrawn`. `offer`, `rejected`, and `withdrawn` are terminal in MVP. `nextActionAt` is an optional calendar date with no time-of-day semantics and triggers no reminder.

AI result currentness is computed from source identity and versions: resume analysis is current only if its source text version matches the resume; job match and interview questions are current only if source resume identity/text version and job description version match current records. If a source changes or resume is replaced/deleted, mark the result stale (or clear it) and never display it as current. Re-running interview generation replaces the prior question result.

## Relationships

```mermaid
erDiagram
  USER ||--o| RESUME : owns
  USER ||--o{ JOB : saves
  USER ||--o{ APPLICATION : tracks
  JOB ||--o| APPLICATION : has
  USER { ObjectId _id string email string passwordHash }
  RESUME { ObjectId _id ObjectId ownerId string storageKey string text }
  JOB { ObjectId _id ObjectId ownerId string company string role }
  APPLICATION { ObjectId _id ObjectId ownerId ObjectId jobId string status }
```

## Indexes

- `users`: unique index on normalized `email`.
- `resumes`: unique index on `ownerId` for one active resume; index on `{ ownerId, updatedAt }` if resume listing/sorting is used.
- `jobs`: `{ ownerId, updatedAt: -1 }` for user job listing; optional text/search index only if product requirements warrant it.
- `applications`: unique compound `{ ownerId, jobId }`; `{ ownerId, status }`; `{ ownerId, updatedAt: -1 }`.
- Add TTL indexes only for explicitly temporary data with a defined retention rule; do not TTL-delete user records without a product policy.

## Validation and lifecycle

Normalize email; enforce maximum field and text sizes; trim user text; validate URLs and status enum; reject invalid ObjectIds. MVP upload accepts PDF only, at most 5 MB; malformed, empty, unsupported and unextractable PDFs return clear errors. OCR is not supported. Deleting a job deletes its linked application in the same owner-scoped operation.

Account deletion is an idempotent staged workflow. Set `deletionState=pendingCleanup` and `deletionRequestedAt` so the visible state is “Deletion pending”; block normal access except logout and deletion-status retrieval. Retry cleanup of owned resume objects and MongoDB records. Repeated attempts are safe: missing objects count as already deleted; failures retain minimal cleanup metadata and retry until successful. After owned content and private files are removed, retain only a minimal deletion tombstone (opaque account ID, state and completion timestamp), with no email, password hash, resume or job data. Report “Deletion complete” through the status response and clear the session. Encrypted backups are not synchronously rewritten; they expire under a published retention period, which remains an open policy decision.

## Sensitive data

Resume extracted text is sensitive. Restrict database and operator access, encrypt managed storage and backups at rest, use TLS in transit, never put resume content in URLs or routine logs, and send only required text to the configured LLM provider. Provider and retention choices need review before launch.
