# Phoenix OS — Technical Discovery Snapshot

**Date:** 2026-12-16  
**Scope:** Read-only GitHub, Vercel and Supabase inspection plus feature-branch source review.  
**Status:** Current engineering snapshot; not a production-readiness or security certification.

## 1. GitHub repository

Repository: [Phoenix375/Phoenix-OS](https://github.com/Phoenix375/Phoenix-OS)

Active implementation branch: `build/phoenix-os-foundation`  
Pull request: [#1 — Build Phoenix OS foundation](https://github.com/Phoenix375/Phoenix-OS/pull/1)

The pull request remains open, draft and unmerged. The inspected head is `f32a8eb354e5474b8684113fdc146a7b43b27174`. GitHub Actions workflow run `48997853822` completed successfully, and the GitHub commit status reports Vercel success.

The repository contains a Next.js App Router application, Supabase SSR helpers, PKCE callback, sign-out route, middleware route protection, a responsive seven-module shell, Phoenix Spark, theme controls, a Focus List and authentication UI.

The login page currently offers password sign-in, password recovery, email magic-link sign-in and a Google OAuth entry point. Google OAuth code is present, but the Google OAuth client and Supabase Google provider have not been confirmed configured. No complete real-user authentication round trip has been verified in this audit.

The Focus List server actions read and upsert `user_app_settings` using the authenticated user ID and key `phoenix.focus_tasks.v1`. The actual table, unique constraint on `user_id,setting_key`, grants and RLS policies could not be inspected in this session. Therefore cloud persistence is implemented in code but is not yet verified against the live database.

No root or web workspace `package-lock.json` was found. CI currently uses `npm install`, not deterministic `npm ci`; lockfile and reproducible-install work remains outstanding.

## 2. Vercel deployment

Project: `phoenix-os`  
Project ID: `prj_Lt7lQpDkeBA0B9dxt3tN7CIwEda4`  
Feature branch: `build/phoenix-os-foundation`

Latest inspected preview deployment:
[https://phoenix-1fqxluqx4-phoenix375-dev.vercel.app](https://phoenix-1fqxluqx4-phoenix375-dev.vercel.app)

Deployment ID: `dpl_D8j4ARmfdrQvfNmma5K7DTAzavfV`  
State: `READY`  
Commit: `f32a8eb354e5474b8684113fdc146a7b43b27174`

This is a preview deployment. No production deployment or merge to `main` was performed or approved. Preview access may be subject to Vercel Deployment Protection.

## 3. Supabase project and database access

Project reference: `qnupjgwzyxindriqfmlr`  
Project name: `Phoenix-growth-os`  
Region: `eu-central-1`  
Project metadata status: `ACTIVE_HEALTHY`  
PostgreSQL: 17.12

The project metadata endpoint reports the project as active and healthy. However, live inspection is currently inconsistent:
- Table and extension introspection failed with PostgreSQL error `28P01` (password authentication failed for `supabase_read_only_user`).
- Migration listing failed with PostgreSQL error `28P01` (password authentication failed for `postgres`).
- Supabase issue checks reported their security, performance and health checks as unavailable, with a hibernation message.
- The 24-hour log queries returned no rows.

These failures do not establish that the database is empty, healthy, secure, or hibernated. They establish that this session cannot currently inspect the database. No schema, migration, policy, grant, storage or user-data changes were made.

**Open blocker:** Restore reliable read-only database introspection, then inspect tables, constraints, grants, RLS policies, views, functions, triggers, storage buckets and Auth configuration before making database changes. Do not reset credentials or alter production configuration without the owner's involvement.

## 4. NEXORA boundary

NEXORA remains a separate academic product and owns academic workflows, question banks, assessments, attempts, grading and academic reports. Phoenix OS Academics should provide the integrated personal experience and consume NEXORA through a documented interface. Runtime integration is not verified.

## 5. Current verified status

| Area | Evidence-based status |
|---|---|
| Product direction and module ownership | Documented |
| Seven-module application shell | Implemented on feature branch |
| Overview, Phoenix Spark and theme controls | Implemented; manual QA outstanding |
| Login UI | Password, recovery, magic link and Google entry point implemented |
| Google OAuth provider | Configuration and round-trip test pending |
| Focus List | Server persistence code present; live schema/RLS and round-trip unverified |
| GitHub CI | Latest inspected run passed |
| Vercel preview | READY for inspected feature-branch commit |
| Supabase project metadata | Accessible; reports ACTIVE_HEALTHY |
| Supabase DB introspection | Blocked by database password-authentication failures |
| Phoenix Edge Functions | No functions returned in the previous inspection |
| Phoenix AI and voice | Not connected |
| NEXORA integration | Boundary documented; live integration not verified |
| Production release | Not approved or verified |

## 6. Next engineering gates

1. Restore read-only Supabase database inspection and verify the existing schema and security posture.
2. Verify `user_app_settings` and the Focus List's ownership, RLS and uniqueness requirements; only then run a real persistence test.
3. Complete Supabase Auth redirect allowlisting and configure Google OAuth.
4. Perform browser QA of login, callback, protected routes, sign-out, module navigation, themes and Focus List.
5. Add a committed lockfile and deterministic CI installation.
6. Add automated tests for authentication, protected routes and cross-user access denial.
7. Build one persistent module vertical slice at a time; integrate NEXORA through its established boundary.
8. Connect Phoenix AI only after permission-scoped read/action interfaces, approvals and auditability are in place.

## Safety boundary

This inspection was read-only. No production deployment, database migration, schema mutation, data write, credential change, or merge to `main` was performed.
