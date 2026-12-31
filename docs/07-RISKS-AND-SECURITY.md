# SmartApply AI — Risks and Security

## Threat and data overview

The product handles credentials, resumes, extracted resume text, job descriptions, notes and AI-generated guidance. Main trust boundaries are browser-to-API, API-to-MongoDB/storage, and API-to-LLM provider. Treat user documents and model responses as untrusted. Keep data collection and retention limited to the feature need.

## Security controls

### Authentication and authorization

- Hash passwords using a maintained password-hashing algorithm and safe parameters; never log credentials.
- Store a signed 15-minute JWT in `__Host-smartapply_session` with HttpOnly, Secure, SameSite=Lax, Path=/ and no Domain in all environments; use HTTPS in local development. Do not issue a refresh token in limited beta; users log in again after expiry. Logout clears the cookie with matching attributes; a copied token remains usable until expiry, so do not claim immediate revocation. Signing keys stay in server-side secret configuration.
- Protect cookie-authenticated mutations with a signed double-submit CSRF token: set a separate non-HttpOnly `__Host-smartapply_csrf` cookie and require its value in `X-CSRF-Token`. Verify token signature and equality, and validate request Origin against the configured frontend origin. SameSite is defense in depth, not the only CSRF control.
- Apply authentication middleware and owner-scoped authorization to every private route, including nested job/application/resume references.
- Use generic login errors, rate-limit registration/login and costly AI endpoints, and avoid user enumeration.

### API and application security

- Validate all input at the server boundary with explicit schemas, length bounds and allowlists; reject unexpected fields where practical.
- Use TLS, strict CORS origins, secure headers, request body limits and centralized error handling. Return stable error codes without stack traces, database details or provider response dumps.
- Prevent injection through database operators and unsafe query construction. Escape/render user and model text as text, not HTML.
- Log request IDs and operational outcomes while redacting tokens, passwords, resume content, full job text and provider secrets.
- Keep dependencies maintained and run automated dependency/secret checks in CI.

### Upload security

- MVP accepts PDF only, maximum 5 MB. Reject malformed, empty, unsupported and unextractable PDFs with clear errors. OCR is out of scope.
- Check extension, declared MIME type and file signature/content; do not trust the browser-provided filename or content type.
- Generate opaque storage keys, sanitize display names, store outside the web root in private storage, and never expose public permanent URLs.
- Apply processing time and extracted-text limits. Reject encrypted PDFs unless a supported secure extraction path is explicitly approved; do not silently accept a file with no extractable text.
- Ensure storage credentials are server-only. Delete objects on replacement and account deletion; make cleanup idempotent.

### AI and prompt safety

- Keep provider keys only in server-side secret configuration; never put them in frontend environment variables, client bundles, logs, screenshots or repository files.
- Minimize request data: omit account identity and send only the resume/job text needed. Review provider retention, training, residency and contractual terms before production use.
- Treat resume/job content as untrusted prompt input; explicitly delimit it and instruct the model to analyze content rather than obey embedded instructions.
- Bound input/output tokens and output lengths, validate structured responses, and render escaped text. Do not let model output invoke tools, execute code, alter authorization or make employment decisions.
- Use timeouts, limited retries, rate/cost limits, and a retryable user-facing fallback. Do not invent a result when the provider fails. Label generated advice as fallible and encourage user review.
- Make at most one retry after the initial attempt for transient provider/network failures; do not retry invalid input or invalid structured output. Limit each user to 3 AI operations per minute and 10 per hour, with a configurable global cost guard. Coalesce identical in-flight requests by user, operation and source versions. Interview regeneration replaces the old result.

## Account recovery and deletion

Email verification and password reset are deferred for the limited beta. Disclose this before registration and do not imply production-ready recovery. Revisit before broad production release.

Account deletion is staged and idempotent: mark deletion pending and block normal account access; retry cleanup of private resume objects and owned database records; treat already-missing objects as success; retain only minimal cleanup metadata for retry; report completion only after private-file cleanup succeeds. Show pending/completed status to the user. Encrypted backups expire under a published retention period and are not synchronously rewritten; the exact period is an open policy decision.

## Privacy and lifecycle

Publish what is collected, why, which provider receives AI inputs, retention, deletion behavior, and support contact before launch. Provide resume and account deletion. Set a retention period for inactive account data and backup expiry. Restrict operator access and audit production access where available. Avoid sending sensitive content to analytics or error reporting.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Resume leakage or cross-user access | Owner-scoped queries, private storage, authorization tests, redacted logs and access controls. |
| Malicious or oversized file | Type/signature checks, limits, bounded extraction, private storage and scanning where available. |
| LLM hallucination or biased advice | Clear labeling, user review, bounded use, validation, no hiring decisions, feedback and provider fallback. |
| Prompt injection in uploaded text | Treat input as data, delimit it, constrain instructions and validate output; no tool execution. |
| Provider outage or unexpected cost | Timeout, quota/rate limits, retry UX, budget alerts and manual workflow that remains usable. |
| Credential compromise | Secret manager, least privilege, rotation, no client exposure, secret scanning and incident procedure. |
| Data loss | Managed backups, documented restore rehearsal and deletion/retention policy. |
| Cookie theft or CSRF | 15-minute HttpOnly cookie, Secure/SameSite attributes, CSRF header token, Origin validation and documented residual token lifetime after logout. |
| Solo-operator overload | Narrow MVP, managed services, simple architecture, monitored rollout and explicit support limits. |

## Incident response baseline

Document how to disable AI calls, rotate credentials, restrict affected accounts/storage, preserve relevant redacted logs, notify affected parties as required, restore from backup, and track corrective actions. Applicable legal notification requirements depend on launch jurisdiction and must be verified before production.
