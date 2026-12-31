# Repository guidance

## Product and architecture

- Follow the MVP requirements in `docs/02-PRD.md`, architecture in `docs/03-SYSTEM-ARCHITECTURE.md`, data rules in `docs/04-DATABASE-DESIGN.md`, and security controls in `docs/07-RISKS-AND-SECURITY.md`.
- Keep this a modular monolith: Next.js App Router + React/TypeScript frontend, Python/FastAPI API, MySQL persistence, private resume storage, and a server-only AI provider adapter.
- Saved jobs and tracked applications are distinct records. Only an explicit user action after applying creates an application.
- AI output is advisory. Tie it to source versions and never display stale output as current.
- The MVP does not submit job applications, scrape job boards, or promise employment.

## Security and privacy

- Never commit secrets, real user data, resume contents, tokens, or provider payloads. Use `.env.example` with placeholders and keep `.env` ignored.
- Derive ownership from the authenticated session. Scope every private-resource query by owner and return the same not-found response for missing and foreign records.
- Hash passwords, use an HttpOnly session cookie, protect cookie-authenticated state changes with CSRF checks, and keep provider keys server-side.
- Validate uploads by size, media type, signature and extracted content. Store them outside public assets with opaque keys.
- Do not log credentials, resume text, full job descriptions, notes, or provider secrets.

## Implementation and evidence

- Build one reviewable vertical slice at a time and update the evidence pack with commands actually run and outcomes.
- Run the documented Next.js production build for frontend changes and Python checks/tests for API changes when requested.
- Do not claim external-service, deployment, security, or end-to-end verification without evidence from that environment.
- Keep decisions that require hosting, legal, provider-retention, backup, or budget confirmation in `docs/DECISIONS.md`.
