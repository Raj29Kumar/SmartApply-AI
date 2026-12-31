# Decisions and Open Items

## Confirmed for this implementation

- Product remains SmartApply AI: a private, single-user job-search workspace. It does not submit applications automatically.
- Target architecture is Next.js App Router + React + TypeScript, FastAPI + Python, MySQL, SQLAlchemy/Alembic, and private resume storage.
- Saved jobs and tracked applications remain distinct; the user submits externally and explicitly starts tracking afterward.
- AI is optional, server-side, advisory, version-tied, and disabled until provider configuration is approved.
- Documentation is the first delivery stage; runtime migration follows the roadmap one vertical slice at a time.

## Open before AI is enabled

- Select exact provider and model.
- Review provider terms for resume/job data use, retention, training, residency and deletion.
- Set a monetary/global AI cost limit and operational timeout.

## Open before production

- Select hosting vendor/region, MySQL provider, private object storage, and frontend/API topology.
- Define account data retention, encrypted backup expiry, restore cadence, and deletion language.
- Confirm applicable privacy/legal requirements and publish privacy terms.
- Choose production session duration, allowed origins, domain, secret rotation and monitoring.
- Set service objectives and release/rollback owner.

## Product naming

Repository and docs currently use **SmartApply AI**. Challenge-form title/brand can be changed after the owner confirms the preferred public name; no rename has been applied yet.
