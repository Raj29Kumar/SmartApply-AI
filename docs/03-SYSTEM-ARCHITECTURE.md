# SmartApply AI — System Architecture

## Architecture decision

Use a single repository and a modular monolith. The browser hosts the React/Vite/TypeScript SPA styled with Tailwind CSS. It calls a Node.js/Express TypeScript API over HTTPS. The API owns authentication, authorization, validation, application rules, resume processing and LLM integration. MongoDB stores account and job-search records. A private file-storage boundary holds resume originals; local private storage is suitable for development, while production storage must be selected and configured before launch. Recharts renders simple dashboard summaries.

```mermaid
flowchart LR
  User[Job seeker] --> UI[React + Vite + TypeScript + Tailwind]
  UI -->|HTTPS JSON; HttpOnly JWT cookie + CSRF token| API[Express API / modular monolith]
  API --> Auth[Authentication and authorization]
  API --> Domains[Resume, jobs, applications, dashboard]
  Domains --> Mongo[(MongoDB)]
  Domains --> Storage[Private resume storage]
  Domains --> AI[AI provider adapter]
  AI --> LLM[LLM API]
  UI --> Charts[Recharts dashboard]
```

## Module responsibilities

- **Web:** route protection, forms, client-side usability validation, API client, accessible state handling and charts. Client validation is convenience only; API validation is authoritative.
- **API boundary:** versioned REST endpoints, authentication middleware, request limits, schema validation, ownership checks, centralized errors and rate limits on costly/sensitive operations.
- **Auth:** registration, login/logout, password hashing, token issue/validation and account deletion.
- **Resume:** upload constraints, content inspection, text extraction, private object lifecycle, analysis request and deletion.
- **Jobs/applications:** manual job CRUD, match requests, status/notes/date updates and owner-scoped queries.
- **AI adapter:** provider-neutral typed interface, prompt templates, timeout/retry policy, output validation and safe error mapping. Provider implementation and credentials remain server-side.
- **Persistence:** Mongoose or an equivalent typed MongoDB data layer; schema validation, ownership indexes and migrations/index management documented.

## API shape (proposed)

Use `/api/v1` JSON endpoints. Resources: `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/csrf`, `/me`; `/account` (delete request) and `/account/deletion-status`; `/resumes` and `/resumes/:id/analyze`; `/jobs` and `/jobs/:id/match`; `/applications` and `/applications/:id`; `/jobs/:id/interview-questions`; `/dashboard/summary`. Exact HTTP methods are conventional REST methods. All resource queries include authenticated owner scope; never accept an owner ID from the client as authority. During deletion, only logout and deletion-status retrieval remain available to the account.

### Response contract

All successful JSON responses use `{ "data": <payload>, "meta": { "requestId": "..." } }`; list responses include pagination information in `meta`. All failures use `{ "error": { "code": "STABLE_CODE", "message": "Safe user-facing message", "details": [], "requestId": "..." } }`. `details` may contain field-level validation errors but never stack traces, provider payloads or sensitive values. Use appropriate HTTP status codes. For a resource ID that is malformed, absent, or belongs to another user, return the same `404 NOT_FOUND` response so ownership is not disclosed. Authentication failures return `401`; validation failures `400`; rate limit `429`; unexpected failures `500` with a generic message.

Collections are owner-scoped. Job/application/resume list endpoints use cursor pagination ordered by `{ updatedAt desc, _id desc }`, default page size 20 and maximum 100. Dashboard summary is aggregated and not paginated. No pagination is needed for the single resume or an individual job’s generated result.

### Authentication and CSRF contract

Issue a signed JWT with a 15-minute expiry in a cookie named `__Host-smartapply_session`. Set `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, and no `Domain` in all environments; local development uses HTTPS. Do not issue a refresh token in the limited beta; expiry requires login again. Logout clears the cookie with matching attributes; an already copied token can remain usable until its 15-minute expiry. Keep signing keys server-side and rotate them through deployment secret configuration.

Because browsers attach cookies automatically, state-changing requests require CSRF protection: `/auth/csrf` sets a separate signed, non-HttpOnly `__Host-smartapply_csrf` cookie and returns the same token; clients echo it in `X-CSRF-Token`. Verify token signature and equality, verify `Origin` against the configured frontend origin, and reject missing/invalid tokens. `SameSite=Lax` is defense in depth, not the sole control. Never expose the JWT to JavaScript.

## AI provider adapter

Domain services call application operations such as `analyzeResume`, `matchResumeToJob`, and `generateInterviewQuestions`. These accept minimized, bounded text and options and return validated domain DTOs. The provider adapter maps domain operations to provider requests, keeps model names/configuration on the server, makes at most one automatic retry after the initial attempt for transient failures, and maps provider errors into stable internal categories. Each user-requested operation counts once toward the 10/hour and 3/minute per-user limits; its automatic retry is part of that operation. Apply a configurable global cost guard. Coalesce identical in-flight requests by user, operation and source versions. Interview regeneration replaces the prior result. Persist successful results with provider/model metadata and source versions. Validate output shape, length and allowed fields; invalid output gets no automatic retry, though a user may initiate a new request within the limits. Never fabricate a result.

## Data and request flow

1. Browser sends an authenticated request over TLS.
2. API authenticates, validates payload and resolves the account from the session.
3. Domain service verifies ownership and applies rules.
4. CRUD is persisted in MongoDB; upload bytes go to private storage after validation.
5. AI request is made server-to-server with only necessary resume/job text. Result is validated and stored.
6. API returns a minimal response DTO; logs contain request IDs and operational metadata, not resume text, tokens or credentials.

## Deployment topology

Deploy the static frontend and API to managed hosting, with MongoDB and private object storage managed services. Terminate TLS at the hosting edge, restrict database network access, configure CORS to the deployed frontend origin, and provide secrets through the host’s secret facility. Separate development, staging and production configuration. Use health checks, structured logs, backups and a documented restore procedure. Choose specific vendors, region and budget before deployment.

## Remaining decisions before implementation

Hosting and storage vendors/region; PDF extraction library; LLM provider/model and data-processing terms; exact global AI cost guard; retention period and backup expiry; numeric non-AI service objectives. The authentication, API response, pagination and AI retry/rate policies above are decided. These remaining choices do not change the approved architecture.
