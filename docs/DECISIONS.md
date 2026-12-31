# Decisions and open items

## Working development assumptions

- The API will use MongoDB and an OpenAI server-side adapter, pending provider/model and data-terms review.
- Local development may use private filesystem storage outside the frontend static root.
- OpenAI calls remain disabled unless `OPENAI_API_KEY`, `OPENAI_MODEL`, and `GLOBAL_AI_ENABLED=true` are explicitly supplied.
- Local AI request limits are currently held in process memory and reset on restart; this is not production-safe for multiple API instances.
- Production deployment is out of scope until provider, hosting/region, budget, storage, and retention decisions are approved.

## Required before limited production

- Select an exact OpenAI model and review resume data processing, retention, training, and residency terms.
- Select hosting region, private object storage, MongoDB hosting, secrets management, and allowed frontend origin.
- Publish encrypted backup expiry and account-data retention periods; the product must not invent a duration.
- Set global AI cost guard and operational limits.
- Confirm jurisdiction-specific privacy/security obligations.
