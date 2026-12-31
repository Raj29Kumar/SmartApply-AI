# SmartApply AI — Codex Workflow and Evidence

## Purpose

This is the project’s proposed eight-stage working workflow: **Understand, Define, Plan, Design, Build, Test, Deploy, Automate**. It is a project convention, not a claim that these stages are verified official Codex requirements. Use the repository’s applicable instructions and the user’s authorization as the source of truth for each task.

## Stages

1. **Understand:** inspect repository state, instructions, existing behavior and constraints. Record the user goal and unknowns before editing.
2. **Define:** agree on user outcome, MVP boundary, acceptance criteria, data/security needs and exclusions.
3. **Plan:** identify dependencies, smallest vertical slice, risks and validation evidence. Keep work appropriate for one developer.
4. **Design:** document UX states, API/data contracts, ownership rules, AI adapter behavior and deployment choices before implementation.
5. **Build:** implement one reviewable slice at a time; preserve architecture; keep secrets out of source; update docs when a decision changes.
6. **Test:** run focused automated and manual checks tied to acceptance criteria. Report commands and actual results; do not claim checks that were not run.
7. **Deploy:** prepare a reviewable release, validate configuration and rollback, then deploy only within the user’s authorization. Check health and smoke flows.
8. **Automate:** add repeatable CI checks, secret/dependency scanning, deployment steps, backup verification and evidence capture where useful.

## Task loop

For each task, capture the requested outcome, inspect relevant files and instructions, state assumptions, make the smallest cohesive change, run only appropriate checks, review the diff, and summarize what changed with verification evidence. Keep sensitive values out of command output and documentation. If a task changes an approved scope or architecture, surface the decision before implementing that change.

## Evidence collection plan

Maintain a lightweight release record (for example, a dated entry in the project changelog or release notes) with:

- task/requirement identifiers and acceptance criteria addressed;
- relevant changed files and concise rationale;
- commands actually run and pass/fail result, including tool/runtime versions when useful;
- manual checks performed, environment (local/staging) and observed result;
- security-relevant evidence: secret scan result, authorization test coverage, upload boundary checks, dependency review and deletion behavior;
- deployment revision, health/smoke evidence, backup/restore evidence and rollback reference;
- known gaps, provider limitations and follow-up owner/date.

Evidence must be reproducible and must not contain API keys, access tokens, passwords, resume text or unnecessary personal data. Use redacted logs and synthetic test fixtures. Screenshots should avoid account details and secrets. A check is “verified” only when there is recorded evidence that it ran successfully.

## Working agreements

- Do not install packages or implement application code during documentation-only work.
- Prefer explicit decisions and small PR-sized changes over speculative infrastructure.
- Keep external LLM calls isolated behind the provider adapter and mock them in routine tests.
- Distinguish proposed workflow guidance from official product or platform requirements.
- Report uncertainty plainly; unresolved choices belong in a decision list rather than being presented as settled facts.
