# Repository guidance

## Product and architecture

- Follow the MVP requirements in `docs/02-PRD.md`, architecture in `docs/03-SYSTEM-ARCHITECTURE.md`, data rules in `docs/04-DATABASE-DESIGN.md`, and security controls in `docs/07-RISKS-AND-SECURITY.md`.
- Keep this a modular monolith: React/Vite/TypeScript frontend, Node/Express/TypeScript API, MongoDB persistence, private resume storage, and a server-only AI provider adapter.
- Saved jobs and tracked applications are distinct records. Only an explicit user action after applying creates an application.
- AI output is advisory. Tie it to source versions and never display stale output as current.

## Security and privacy

- Never commit secrets, real user data, resume contents, tokens, or provider payloads. Use `.env.example` with placeholders and keep `.env` ignored.
- Derive ownership from the authenticated session. Scope every private-resource query by owner and return the same not-found response for missing and foreign records.
- Keep passwords hashed, the session JWT HttpOnly, state-changing cookie requests CSRF protected, and provider keys server-side.
- Validate uploads by size, media type, signature and extracted content. Store them outside public assets with opaque keys.
- Do not log credentials, resume text, full job descriptions, notes, or provider secrets.

## Implementation and evidence

- Build one reviewable vertical slice at a time and update the evidence pack with commands actually run and outcomes.
- Run `npm run build` in `frontend` for frontend changes and the root backend scripts for API changes.
- Do not claim external-service, deployment, security, or end-to-end verification without evidence from that environment.
- Keep decisions that require hosting, legal, provider-retention, backup, or budget confirmation in `docs/DECISIONS.md`.
