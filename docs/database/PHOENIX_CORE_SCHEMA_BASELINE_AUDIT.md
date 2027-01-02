# Phoenix OS — live database schema baseline audit

**Audit date:** 2026-12-30  
**Repository:** Phoenix375/Phoenix-OS  
**Source branch:** `build/phoenix-os-foundation`  
**Source commit inspected:** `d03adc1f8a7fb6aec005bcbf3a3f575740575b57`  
**Database:** Supabase project `Phoenix-growth-os` (`qnupjgwzyxindriqfmlr`)  
**Mode:** Initial read-only inspection (2026-12-30); follow-up security remediation applied 2027-01-02 (see Sections 9–10).

## Executive result

The repository did not contain a Supabase project directory, SQL schema, or migration files. Supabase reports an empty migration history, while the live `public` schema contains 21 tables. All 21 tables have RLS enabled.

The 21 tables divide into:
- **7 non-academic Phoenix OS tables** included in the proposed baseline.
- **14 academic tables** excluded in full pending the user's decision on whether they belong to Phoenix OS or NEXORA.

The proposed SQL baseline is intentionally limited to those seven non-academic tables. It is a clean-database baseline, not a migration to run against the populated live project.

## 1. Does the app use this Supabase project?

The repository code reads `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the environment in its browser client, server client and middleware. The repository's `.env.example` contains placeholders only; it does not hard-code a project reference.

The Vercel project `phoenix-os` has preview environment variables scoped to Git branch `build/phoenix-os-foundation`. A non-decrypted metadata check and a private comparison of the configured preview URL confirmed that it resolves to project reference `qnupjgwzyxindriqfmlr`. The values themselves are deliberately not copied into this report.

**Conclusion:** the feature-branch Vercel preview is configured to use the inspected Supabase project. This does not establish that a production deployment uses it; the inspected Vercel environment listing showed no production variables.

## 2. Repository inventory

Inspected the recursive tree at the source commit and the app's Supabase client/server/middleware, environment template, focus-list server action, package manifests, README, technical discovery note and CI workflow.

Found:
- Supabase SSR client/server/middleware integration.
- App code that reads and writes `public.user_app_settings`.
- A generic `.env.example` with public URL and publishable-key placeholders.
- No `supabase/` directory, `config.toml`, `config.jsonc`, SQL schema files or migration files.
- No committed migration history or lockfile at the inspected branch head.

The README already states that live schema/RLS verification is outstanding and that database changes should be managed through reviewed migrations.

## 3. Live public schema inventory

| Table | Included? | Live structure summary |
|---|---:|---|
| `bible_reflections` | Yes | `user_id uuid`, `record_key text`, `data jsonb`, `created_at`, `updated_at`; composite PK |
| `custom_bible_plans` | Yes | Same JSON-record structure; composite PK |
| `daily_reviews` | Yes | Same JSON-record structure; composite PK |
| `diary_entries` | Yes | Same JSON-record structure; composite PK |
| `goal_plans` | Yes | Same JSON-record structure; composite PK |
| `user_app_settings` | Yes | `user_id uuid`, `setting_key text`, nullable `setting_value text`, `updated_at`; composite PK |
| `weekly_reviews` | Yes | Same JSON-record structure; composite PK |
| 14 `academic_*` tables | No | Excluded; see boundary below |

All seven included tables have:
- RLS enabled; RLS is not forced.
- One `FOR ALL TO authenticated` owner policy using and checking `auth.uid() = user_id`.
- A composite primary key on `(user_id, record_key)` for JSON-record tables, or `(user_id, setting_key)` for `user_app_settings`.
- A foreign key from `user_id` to `auth.users(id)` with `ON DELETE CASCADE`.
- No secondary indexes or sequences beyond the primary-key indexes.
- No custom triggers or custom functions attached to these seven tables.

The seven tables have table-level grants to `anon`, `authenticated` and `service_role`; `postgres` owns the live objects. The policies target only `authenticated`, so the presence of table grants does not itself grant anonymous row access. The baseline reproduces the observed grants rather than silently changing the live security model.

## 4. Academic boundary

The other 14 public tables are:
`academic_semesters`, `academic_courses`, `academic_course_offerings`, `academic_enrolments`, `academic_assessments`, `academic_assessment_results`, `academic_assessment_attempts`, `academic_study_sessions`, `academic_resources`, `academic_topics`, `academic_study_session_topics`, `academic_learning_assessments`, `academic_learning_assessment_results`, and `academic_topic_mastery`.

The live database also contains eight academic validation functions and eight academic triggers attached to academic tables. They are intentionally not reproduced in this Phoenix core baseline. No academic table, function, trigger, policy or grant is changed by this proposal.

## 5. Material code/schema mismatch

The Focus List server action uses setting key `phoenix.focus_tasks.v1` when reading and upserting `user_app_settings`.

The live `user_app_settings_setting_key_check` constraint currently permits only:
- `bible_plan_start_date`
- `active_bible_plan_id`

Therefore a Focus List write using `phoenix.focus_tasks.v1` violates the live CHECK constraint and cannot persist. This is a confirmed code/schema mismatch, not a speculative concern. The baseline preserves the live CHECK constraint so the snapshot does not conceal or silently fix the defect.

**Recommended separate follow-up:** decide whether the settings table should permit this key or whether Focus List should use a dedicated table. Make that change in a separately reviewed migration with a regression test; do not fold it into a schema snapshot.

## 6. Migration and test status

Supabase reports no recorded migrations. The repository has no existing SQL or migrations to compare or reconcile. The proposed migration creates only the seven scoped tables, their keys/checks/FKs, RLS policies and observed table grants. It contains no functions or triggers because none belong to the seven included tables.

**Database execution test: BLOCKED / NOT RUN.** The available execution environment has no Supabase CLI, PostgreSQL server/client, Docker or Podman runtime. No paid disposable Supabase branch was created. No hosted DDL was run. Static comparison against the read-only catalog was completed, but it is not equivalent to a clean-database migration test.

The Supabase CLI v3 migration workflow should be used when a local runtime is available. In particular, CLI v3 defaults database commands to local and uses `--remote` explicitly for hosted targets; do not link this audit environment to the live project or run a remote push.



**Migration-file provenance:** the Supabase CLI was not installed in this execution environment, so the timestamped migration file was committed directly rather than generated with `supabase migration new`. The filename follows the standard timestamp/name convention, but CLI-level migration validation remains outstanding; regenerate or validate it with the pinned CLI when the local toolchain is available.

## 7. Risks and review points

1. **Baseline adoption risk:** the live project has no migration history. This baseline is for a clean local database only; it must not be pushed to the existing live project as-is.
2. **Academic ownership unresolved:** the 14 academic tables and their validation objects remain outside scope.
3. **Focus List persistence defect:** the current key is rejected by the live CHECK constraint.
4. **Grant model:** broad table-level grants exist for `anon`, `authenticated` and `service_role`; RLS currently supplies the row boundary. Consider a least-privilege review separately.
5. **RLS is not forced:** table owners and bypass-RLS roles can bypass row policies as expected by PostgreSQL/Supabase role semantics.
6. **No clean database execution evidence:** local Supabase/PostgreSQL validation remains a release gate.
7. **Production target unverified:** the inspected Vercel configuration confirms the feature-branch preview target, not a production environment.

## 8. Explicit non-actions

- No live database schema, data, grants, policies, functions, triggers or migration history were changed.
- No academic tables or NEXORA-owned workflows were changed.
- No secrets, publishable keys, credentials or user rows are included.
- No Supabase branch or paid resource was created.
- No merge, deployment or production action was performed.

## Source files

- Proposed baseline: `supabase/migrations/20261230213000_phoenix_core_schema_baseline.sql`
- Live schema evidence: Supabase catalog introspection queries run read-only on 2026-12-30.
- Application consumer: `apps/web/app/actions/focus.ts`
- Supabase client configuration: `apps/web/lib/supabase/client.ts`, `server.ts`, `middleware.ts`


## 9. Security remediation addendum — 2027-01-02

A follow-up read-only review expanded the privilege inventory to all 21 public tables and all eight academic trigger functions. All 21 tables had RLS enabled and owner-scoped authenticated policies. However, the observed grants were broader than required.

**Applied migration:** `20270102125655` — `20270102130000_security_hardening_public_api`.

Migration file: `supabase/migrations/20270102125655_20270102130000_security_hardening_public_api.sql`.

The migration:
- Revoked all table privileges from `anon` on all existing public tables.
- Removed `TRUNCATE`, `REFERENCES`, `TRIGGER` and `MAINTAIN` from `authenticated`, preserving normal `SELECT`, `INSERT`, `UPDATE` and `DELETE`.
- Pinned all eight academic trigger functions to an empty `search_path`.
- Changed the two trigger-only `SECURITY DEFINER` functions to `SECURITY INVOKER`.
- Revoked direct function execution from `PUBLIC`, `anon` and `authenticated` for the eight trigger functions.
- Hardened `postgres` default privileges: future public tables/sequences are least-privilege, public-schema functions receive no default execution for API roles, and the global default `PUBLIC EXECUTE` grant is revoked for all future functions created by `postgres` (future functions require explicit grants in every schema).

**Post-migration verification:**
- 21 public tables remain; all 21 have RLS enabled.
- Zero public tables are accessible to `anon` through the checked table privileges.
- Zero public tables retain the removed elevated table privileges for `authenticated`.
- All eight academic triggers remain enabled.
- All eight trigger functions are now `SECURITY INVOKER` with an empty search path.
- The Supabase security issue list now contains only `auth_leaked_password_protection`.

**Known platform limitations and remaining action:**
- The Supabase organization is on the Free plan. Supabase documents leaked-password protection as Pro-and-above; no plan upgrade or cost was authorised.
- The connected database role is `postgres` and is not a member of `supabase_admin`; managed default ACLs owned by `supabase_admin` were not changed. Application migrations should create objects as `postgres` and specify explicit grants.
- No table data, RLS policies, academic ownership, trigger definitions, or NEXORA records were changed.
- No clean disposable PostgreSQL execution or authenticated application journey test has yet been performed. The live catalog and advisor checks verify metadata and privileges, not complete runtime behaviour.

The baseline's seven-table grant statements have been corrected to grant only row-level CRUD to `authenticated` and full backend access to `service_role`; no anonymous table access is granted.


## 10. GitHub repository protection — 2027-01-02

A branch metadata check found that the repository's `main` branch is not protected and required status checks are disabled. The working database baseline branch is also unprotected. This is a repository governance/security gap: changes can reach the default branch without a required pull-request review or passing CI gate.

The connected GitHub toolset does not expose a branch-protection/ruleset write operation, so no protection settings were changed.

**Required manual configuration before production work:**
- Protect `main` with pull requests required; prohibit direct pushes and force pushes.
- Require the relevant CI checks (lint, typecheck, build, automated tests and database migration validation) once those checks exist and report stable names.
- Require branch to be up to date before merge where practical.
- Restrict branch deletion and force pushes.
- Keep emergency bypass limited to the repository owner and document its use.

Do not require an approval count that cannot be satisfied by the current reviewer arrangement. Add independent review (Claude or another human reviewer) to the release process instead.
