# SmartApply AI — Problem Statement

## Summary

SmartApply AI helps an individual job seeker organize a job search and prepare for opportunities. Job seekers often keep resume versions, job descriptions, application status, and interview preparation in separate documents and services. This fragmentation makes it harder to tailor preparation to a particular role and to remember the next useful action.

The product brings a resume, saved job, match guidance, application status, and role-specific practice questions into one private workspace. AI output is advisory and must be reviewable; users remain responsible for their resume and application decisions.

## Problem

The target user applies to multiple roles while handling repetitive work: capturing role details, comparing requirements to their experience, monitoring status, and preparing for interviews. Spreadsheet-based tracking can record status but offers little role-specific guidance. General-purpose AI chat can provide guidance but does not maintain a structured application history and may require repeatedly pasting sensitive information.

The MVP addresses this coordination and preparation problem. It does not submit applications, scrape job boards, guarantee hiring outcomes, or replace human judgment.

## Target users

**Primary:** an individual actively seeking employment, comfortable using a web application, who wants to manage a modest set of applications and prepare for interviews. They may be changing roles, returning to work, or applying early in their career.

**Not initially targeted:** recruiters, career services teams, employers, high-volume automated applicants, or users needing a native mobile application.

## Jobs to be done

- When I find a relevant role, I want to save its details so I can return to them.
- When I compare myself with a role, I want evidence-based strengths and gaps so I can focus my preparation.
- When I apply, I want to record the status and notes so I can manage follow-up.
- When an interview is possible, I want role-specific questions so I can practice.
- When I return to the product, I want a quick view of my active search.

## Product outcomes and measures

The MVP should demonstrate that a user can complete the core workflow without switching tools. Measure activation (resume plus first job saved), completion of match analyses, applications with a recorded status, interview question generation, and returning users. Establish baseline targets after usability testing; do not claim AI quality or job-placement outcomes based on usage counts alone.

## Constraints and assumptions

- One developer builds and operates the initial product.
- Web-first, single-user accounts; no collaboration or organization tenancy.
- The implementation stack is Next.js App Router, React, TypeScript, Python/FastAPI, and MySQL. SQLAlchemy/Alembic manage relational persistence. Resume originals use a private storage boundary.
- LLM output can be wrong, incomplete, biased, or inconsistent. The product presents it as suggestions, not fact.
- Resume files and job-search records are sensitive personal data and require data minimization and deletion controls.
- Initial launch audience, hosting region, retention period, provider, budget, and legal jurisdiction remain to be selected before production launch.
