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

## Immediate next tasks

1. Inspect the full Phoenix OS repository tree and technical overview.
2. Inspect Phoenix Growth OS database metadata and security configuration without changing data.
3. Inspect NEXORA's deployed routes and integration boundary.
4. Select the application framework based on the actual repository and deployment constraints.
5. Implement the first reviewed application-shell slice on this branch.
