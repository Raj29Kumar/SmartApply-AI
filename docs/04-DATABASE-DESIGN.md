# SmartApply AI — Database Design

## Storage principles

MySQL is the source of truth for user, resume metadata/text, jobs, applications, AI result metadata, and sessions. Resume originals are stored in private file/object storage; MySQL stores an opaque key only. Every private record has `owner_id`; every read/update/delete is scoped by the authenticated owner. Use UTC timestamps and InnoDB foreign keys.

## Tables

### `users`

`id BIGINT UNSIGNED PK`, `email VARCHAR(254) UNIQUE NOT NULL` (normalized lowercase), `password_hash VARCHAR(255) NOT NULL`, `display_name VARCHAR(80) NULL`, `deletion_state ENUM('active','pending_cleanup','complete')`, `created_at`, `updated_at`.

### `sessions`

`id BIGINT UNSIGNED PK`, `user_id FK`, `token_hash BINARY(32) UNIQUE`, `expires_at`, `revoked_at NULL`, `created_at`. Cookie holds a high-entropy opaque token; database stores only its hash. Expired/revoked sessions cannot authenticate.

### `resumes`

`id BIGINT UNSIGNED PK`, `owner_id FK UNIQUE` (one active resume in MVP), `original_name VARCHAR(120)`, `media_type VARCHAR(100)`, `size_bytes INT UNSIGNED`, `storage_key VARCHAR(128) UNIQUE`, `extracted_text MEDIUMTEXT`, `text_version INT UNSIGNED`, `analysis_json JSON NULL`, `analysis_source_text_version INT UNSIGNED NULL`, `analysis_provider VARCHAR(80) NULL`, `analysis_model VARCHAR(120) NULL`, `analysis_generated_at NULL`, timestamps.

### `jobs`

`id BIGINT UNSIGNED PK`, `owner_id FK`, `company VARCHAR(160)`, `role VARCHAR(160)`, `description MEDIUMTEXT`, `description_version INT UNSIGNED`, `source_url VARCHAR(2048) NULL`, `match_json JSON NULL`, `match_resume_id BIGINT NULL`, `match_resume_text_version INT NULL`, `match_description_version INT NULL`, `match_provider/model/generated_at NULL`, `interview_questions_json JSON NULL`, corresponding resume/version/provider/model/time fields, timestamps. Index `(owner_id, updated_at, id)`.

### `applications`

`id BIGINT UNSIGNED PK`, `owner_id FK`, `job_id FK`, `status ENUM('applied','interviewing','offer','rejected','withdrawn')`, `notes TEXT`, `applied_at DATE NOT NULL`, `next_action_at DATE NULL`, timestamps. Unique `(owner_id, job_id)`; indexes `(owner_id, status)` and `(owner_id, updated_at, id)`.

## Relationships and lifecycle

```mermaid
erDiagram
  USER ||--o{ SESSION : has
  USER ||--o| RESUME : owns
  USER ||--o{ JOB : saves
  USER ||--o{ APPLICATION : tracks
  JOB ||--o| APPLICATION : has
```

- One user owns zero/one active resume and many saved jobs.
- Saving a job does not create an application. Explicit user action after applying creates a separate application in `applied` state and sets `applied_at` to selected date or today.
- Allowed status edges: `applied` → `interviewing|offer|rejected|withdrawn`; `interviewing` → `offer|rejected|withdrawn`. Terminal states have no outgoing edges. Later edits preserve `applied_at`.
- `next_action_at` is a date only; no scheduler or reminder is attached.
- Job deletion removes its application through a transaction or cascading foreign key. Ownership is checked before deletion.
- Resume replacement increments `text_version`; clear or mark resume-derived results stale. Job description edits increment `description_version`; dependent job results become stale.
- Match/interview currentness requires matching resume identity/text version and job description version. Never label stale output as current.
- Account deletion blocks normal use, removes owned rows and private files idempotently, and leaves only a minimal tombstone if needed for cleanup status.

## Constraints and migrations

Use Alembic for every schema change. Add foreign keys and indexes in migrations. Use database uniqueness for normalized email and one resume/application constraints. Validate lengths and state transitions in FastAPI as well as applying database constraints where practical. JSON AI values are accepted only after Pydantic validation. Never persist raw provider request/response payloads by default.

## Sensitive-data rules

Resume text, notes, and job descriptions are sensitive. Keep them out of logs, URLs, analytics, and public assets. Restrict DB/operator access, use TLS, encrypt managed storage/backups at rest, and send only operation-required text to the selected provider. Production retention and backup expiry remain open decisions.
