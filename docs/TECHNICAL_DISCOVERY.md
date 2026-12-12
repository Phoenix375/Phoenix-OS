# Phoenix OS — Technical Discovery Snapshot

**Date:** 2026-12-09 (updated after initial application foundation)  
**Scope:** Read-only repository, supplied report, prototype archive and connected Supabase project discovery.  
**Status:** Initial baseline; not a production-readiness or security certification.

## 1. GitHub repository

Repository: [Phoenix375/Phoenix-OS](https://github.com/Phoenix375/Phoenix-OS)

Reviewed branches:
- `main`
- `build/phoenix-os-foundation`

The repository now contains a runnable Next.js App Router application in `apps/web`, an npm workspace root, Supabase SSR client helpers, email magic-link sign-in, a PKCE callback, sign-out, middleware route protection, a responsive overview shell, seven-domain navigation and a browser-local Focus List. The feature branch also contains architecture, governance, security and build documentation.

The current application is an early preview foundation. Domain screens are placeholders, the Focus List is device-local rather than account-synchronised, and Phoenix AI is a non-connected interface. Authentication code is present, but a real email sign-in round trip and redirect allowlist configuration have not yet been verified.

The root and web workspace package manifests are present. The CI workflow currently installs with `npm install`; a committed lockfile and deterministic `npm ci` workflow remain repository hygiene work.

## 2. Supplied technical overview and prototype

The supplied `Phoenix_OS_Technical_Overview_Report.pdf` establishes the product direction:
- Seven modules: Overview, Academics, Finance, Career, Personal, Life and Analytics.
- Phoenix AI is a permission-aware cross-module intelligence layer, not an eighth module.
- NEXORA is the academic product boundary; avoid duplicating its academic domain logic.
- Intended architecture is a modular monolith with module-owned records and derived Analytics.
- Consequential AI actions require explicit user approval.

The report's historical database counts and frontend observations are explicitly provisional and must not be treated as current live-system facts.

The separately uploaded `phoenix_growth_os_frontend-10.zip` was inspected. It contains a single `index.html` and `README.txt` prototype. Its sections are Overview, Review, Diary, Bible, Analytics and Weekly. It uses browser LocalStorage and does not establish a live Supabase connection or authentication flow. Preserve it as a legacy reference; do not overwrite it or assume it is the latest source.

## 3. Phoenix Growth OS Supabase project

Project reference: `qnupjgwzyxindriqfmlr`  
Project name: `Phoenix-growth-os`  
Region: `eu-central-1`  
Reported project state: `ACTIVE_HEALTHY`  
PostgreSQL: 17.11

Read-only discovery confirmed the project metadata and returned no deployed Edge Functions. Attempts to list public tables with verbose schema details and database migrations both failed because the database connection timed out. No schema, migration, policy, grant, storage, or data changes were made.

**Open blocker:** Complete database metadata and security inspection when the database connection is available. Do not infer that the database is empty or secure from the timeout.

## 4. NEXORA boundary

NEXORA remains a separate project and owns academic workflows, question banks, assessments, attempts, grading and academic reports. Phoenix OS Academics should provide the integrated user experience and consume NEXORA through a documented interface. The integration mode must be selected after inspecting the actual NEXORA application and deployment state.

## 5. Current verified status

| Area | Evidence-based status |
|---|---|
| Product direction | Documented |
| GitHub application foundation | Implemented on `build/phoenix-os-foundation` |
| CI lint/typecheck/build | Passing on latest inspected commit |
| Vercel preview | READY for latest inspected commit |
| Supabase Auth code | Implemented; end-to-end email flow not yet verified |
| Phoenix Supabase database | Project metadata accessible; DB introspection timed out |
| Phoenix Edge Functions | None returned by earlier listing |
| NEXORA integration | Boundary documented; live integration not verified |
| Production release | Not approved or verified |

## 6. Next gates

1. Verify Supabase Auth redirect configuration and complete an end-to-end magic-link sign-in/sign-out test.
2. Retry Phoenix Supabase schema, migrations, grants, RLS, functions and storage discovery before any schema change.
3. Add a committed npm lockfile and deterministic CI installation.
4. Add automated component, integration and end-to-end tests, including unauthenticated and cross-user authorization cases.
5. Design and implement the owner-controlled Memory Vault only after the live database security review.
6. Build one real module at a time with persistence, authorization and tests.

## Safety boundary

This discovery was read-only. No production deployment, database migration, schema mutation, data write, credential change, or merge to `main` was performed.
