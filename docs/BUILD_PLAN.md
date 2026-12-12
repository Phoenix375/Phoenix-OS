# Phoenix OS — Build Plan

## Mission

Build Phoenix OS as a secure, integrated personal operating system for the user's academic, financial, career, personal, and day-to-day life. The seven modules share one identity, data foundation, navigation model, and cross-module intelligence layer.

## Product modules

1. **Overview** — the personal command centre: priorities, upcoming commitments, status summaries, and actionable signals from the other modules.
2. **Academics** — the academic workspace. Integrate the existing NEXORA product and its data deliberately; do not create a competing second academic system.
3. **Finance** — financial accounts, income, expenses, budgets, goals, and useful summaries, with explicit privacy and authorization boundaries.
4. **Career** — career goals, skills, experience, applications, opportunities, and professional development.
5. **Personal** — personal goals, habits, routines, reflections, and self-development.
6. **Life** — practical life administration, plans, reminders, important records, and recurring responsibilities.
7. **Analytics** — cross-module trends, progress, reports, and decision-support views.

**Phoenix AI** is a shared intelligence layer, not an eighth silo. It should use authorized data from connected modules, explain where information came from, respect permissions, and distinguish retrieved facts from general guidance.

## Engineering principles

- Preserve existing product assets and documentation; do not replace the legacy frontend prototype without a migration decision.
- Treat NEXORA as the existing Academics product boundary. Prefer a deliberate integration or shared entry point over copying its academic features or tables.
- Keep production systems untouched during foundation work. Use feature branches, reviewable pull requests, preview deployments, and explicit production approval.
- Use Supabase Row Level Security and server-side authorization as defense in depth. Never expose service-role credentials in browser code.
- Keep secrets out of Git. Document required environment variable names only.
- Build end-to-end vertical slices with tests rather than disconnected mock screens.
- Make data ownership, deletion/export, auditability, and recovery part of the design.
- Do not run schema changes against production until the target project, migration, backup/recovery plan, and approval are clear.

## Delivery sequence

### Phase 0 — Foundation and verification
- Confirm the actual Phoenix OS source tree, framework, build scripts, and current deployment configuration.
- Verify the Phoenix Growth OS Supabase project independently from NEXORA.
- Map existing NEXORA routes, authentication, schema, storage, and deployment before designing the Academics integration.
- Establish a development branch, environment contract, CI checks, and a safe preview workflow.

### Phase 1 — Application shell
- Establish the application framework and design tokens.
- Implement responsive global navigation for all seven modules.
- Add authenticated application layout, profile/preferences foundation, loading/error/empty states, and accessible interaction patterns.
- Keep Phoenix AI as a cross-module assistant entry point with a clear permission model; defer privileged data actions until authorization is tested.

### Phase 2 — Core module slices
- Deliver Overview using real persisted data.
- Integrate Academics with NEXORA without duplicating its domain.
- Deliver Finance, Career, Personal, and Life as independently testable vertical slices with explicit data ownership.
- Build Analytics only on verified, permission-filtered module data.

### Phase 3 — Phoenix AI
- Add provider abstraction, retrieval grounded in authorized user data, source attribution, usage controls, and safe action confirmation.
- Enforce per-module permissions and prevent cross-user data leakage.
- Evaluate answer quality, grounding, and failure behavior before enabling consequential actions.

### Phase 4 — Hardening and release
- Complete functional, accessibility, security, and performance testing.
- Verify backups, restore procedures, monitoring, and incident handling.
- Validate preview deployment and environment separation.
- Obtain explicit approval before production migration or deployment.

## Definition of done

A module is not complete merely because its screen renders. It must have:
- a defined user workflow and data model;
- real persistence and server-side authorization;
- loading, empty, error, and success states;
- validation and accessible interactions;
- automated tests for important behavior and access boundaries;
- documented configuration and operational ownership.

## Current delivery status

- The Next.js application shell and seven-domain navigation are implemented on `build/phoenix-os-foundation`.
- Supabase email magic-link authentication, SSR cookie helpers, PKCE callback, sign-out and middleware route protection are implemented in code.
- The latest inspected GitHub Actions lint, typecheck and production-build checks passed; the latest Vercel preview is READY.
- Real authentication round-trip verification remains pending because the Supabase Auth redirect allowlist has not been confirmed.
- Phoenix Growth OS database introspection previously timed out. No schema or user data has been changed.

## Immediate next tasks

1. Complete the Supabase Auth redirect allowlist setup and test sign-in/sign-out end to end.
2. Retry read-only Phoenix Supabase inspection: tables, migrations, grants, RLS, functions, triggers, views and storage.
3. Add a committed npm lockfile and switch CI to deterministic `npm ci`.
4. Add automated tests for authentication, protected routes, module navigation and critical access boundaries.
5. Design the owner-controlled Memory Vault against verified schema and authorization evidence.
6. Implement the first persistent module slice with export, deletion and audit requirements defined.
