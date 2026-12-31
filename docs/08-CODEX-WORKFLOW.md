# SmartApply AI — Codex Workflow and Evidence

## Challenge lifecycle

Use the challenge’s eight stages as the project delivery record: **Understand, Plan, Build, Test, Review, Document, Ship, Automate**. This describes this repository’s work; it is not a claim that any uncompleted stage has passed.

1. **Understand:** inspect repository, instructions, current behavior, user outcome, constraints and unknowns.
2. **Plan:** choose the smallest vertical slice, list requirements/dependencies, define acceptance criteria and evidence.
3. **Build:** implement only the agreed slice, preserve user data and secrets, update docs when behavior changes.
4. **Test:** run checks tied to acceptance criteria; record exact commands and outcomes.
5. **Review:** inspect diff for correctness, security/privacy, accessible states, stale docs and scope drift; fix findings.
6. **Document:** update README, architecture, decisions and evidence pack from actual work.
7. **Ship:** prepare runnable release, verify configuration and smoke flows in the named environment; record rollback details.
8. **Automate:** add repeatable CI, migrations, scans and release/evidence checks after the workflow is understood.

## Working loop

For each stage, state the outcome, inspect relevant files, implement the smallest coherent change, verify as appropriate, review the diff, and record unresolved gaps. Do not claim commands, tests, model IDs, tokens, deployment, or service access that were not observed. Keep user secrets and real resume/job content out of the evidence.

## Evidence record

`CODEX-EVIDENCE-PACK.md` records artifacts by lifecycle stage, exact commands and outcomes, environment, limitations, and remaining work. Synthetic test data only. Record model/effort/token detail only if the tool makes it available; never invent telemetry.
