# NEXORA Integration Contract

**Status:** Discovery-backed proposal; no runtime integration is implemented.  
**Owner:** Phoenix OS platform architecture  
**Related systems:** Phoenix OS, NEXORA, their separately managed Supabase projects  
**Last reviewed:** 2026-12-09

## 1. Purpose

Define the boundary through which Phoenix OS presents academic information and entry points supplied by NEXORA without copying or taking ownership of NEXORA's academic domain.

This contract is intentionally conservative. It records what the repositories demonstrate today and separates that evidence from future interface decisions.

## 2. Verified repository evidence

### Phoenix OS

- The `build/phoenix-os-foundation` branch now contains a Next.js App Router application under `apps/web`, with a responsive overview, seven-domain navigation shell, an initial browser-local Focus List, Supabase email magic-link authentication, cookie-backed SSR session helpers, a PKCE callback route, sign-out, and middleware route protection.
- The current Phoenix OS app is an early foundation preview. The module screens are not yet functional domain workspaces, the Focus List is not cloud-synchronised, and the Phoenix AI panel is a non-connected interface.
- The preview's Supabase URL and publishable key are configured as encrypted Vercel preview variables for the feature branch. A real sign-in round trip and Supabase redirect allowlist configuration have not yet been verified.
- Phoenix OS architecture assigns academic content, question banks, assessments, attempts, grading and academic learning workflows to NEXORA.
- Phoenix OS owns the cross-module Overview and may consume authorised academic summaries.

### NEXORA

- The repository has `main`, `feat/dashboard-auth-foundation`, and `feat/dashboard-m1` branches.
- The two dashboard feature branches currently expose the same small Next.js App Router dashboard scaffold: `app/layout.tsx`, `app/page.tsx`, and `app/globals.css`.
- The inspected dashboard branch uses Next.js 15.5.29, React 19.3.1 and TypeScript 5.8.3. Its package manifest does not include the Supabase client SDK or an API client dependency.
- The dashboard currently renders explicit empty states. Its search field, tutor prompt, profile menu and dashboard shortcuts are presentation-level interactions; the page itself reports that live data, authentication and the tutor are not connected.
- `docs/M1_DASHBOARD_IMPLEMENTATION.md` reports successful CI typecheck/build runs, but explicitly lists authentication, live data, API/RLS verification, AI requests, music playback, and end-to-end tests as not yet integrated.
- The README on the dashboard branch says the implementation is not yet verified or deployed. The implementation log says no production deployment has been made.
- The inspected `supabase/migrations` tree on `main` contains security-hardening and foreign-key-index migrations. This repository evidence is not a substitute for inspecting the live project's schema, grants, policies, functions, storage and migration history.

These findings are a snapshot of the inspected branches and files, not a claim that no additional work exists elsewhere. The Phoenix OS findings were refreshed on 2026-12-09 after the initial application and authentication foundation was added.

## 3. Ownership and source of truth

| Data or capability | Authority | Phoenix OS behavior |
|---|---|---|
| Courses, course topics and academic materials | NEXORA | Read authorised summaries and deep-link into NEXORA |
| Question banks and assessment definitions | NEXORA | Do not copy or mutate |
| Assessment attempts, responses, grading and academic reports | NEXORA | Display only explicitly shared summaries |
| Study tasks and academic deadlines | NEXORA | Consume a limited, permission-checked projection |
| Academic AI conversations and messages | NEXORA | Do not read or write directly |
| Overall personal dashboard and cross-module navigation | Phoenix OS | Own |
| Cross-module insights | Phoenix OS Analytics | Build derived views; retain NEXORA as academic source |

Phoenix OS must not connect directly to NEXORA's database using a privileged key, reuse NEXORA tables as if they were Phoenix-owned, or reproduce assessment business logic.

## 4. Integration approach

### Phase A — safe launch boundary

The first Academics experience in Phoenix OS should be a clearly labelled NEXORA entry point. It may open NEXORA in a new tab or navigate to its canonical application URL once that URL is verified. Do not invent a production URL or imply single sign-on.

Phoenix OS Overview may initially show an integration status and a link to NEXORA. It must not show fabricated course counts, grades, deadlines or progress.

### Phase B — authenticated read-only summaries

Before showing live academic summaries, establish a documented, versioned NEXORA read interface. Preferred initial shape:

- A server-to-server API owned by NEXORA, or another explicitly approved and authenticated boundary.
- User identity mapped through a verified, stable subject identifier; never trust a client-supplied user ID.
- Narrow read scopes for dashboard summaries only.
- Responses limited to fields required by Phoenix OS, with timestamps and schema version.
- Explicit handling for unauthenticated, forbidden, unavailable, stale and partial responses.
- Auditable access and rate limits.

Do not expose Supabase service-role credentials to the browser or to Phoenix OS client code. Do not use direct cross-project database access as a shortcut.

### Phase C — optional approved actions

If future product requirements need Phoenix OS to create or update academic tasks, define separate command endpoints owned by NEXORA. Each command must validate the signed-in user, enforce NEXORA domain rules, be idempotent where practical, and return a stable result. Consequential actions require user confirmation in Phoenix OS before dispatch.

## 5. Proposed read contract (not yet implemented)

Version the API independently of either application's internal database schema. An initial conceptual response may look like:

```json
{
  "schema_version": "1",
  "subject": "stable-authenticated-subject",
  "generated_at": "ISO-8601 timestamp",
  "courses": {
    "active_count": 0,
    "items": []
  },
  "deadlines": {
    "upcoming_count": 0,
    "items": []
  },
  "study_activity": {
    "last_activity_at": null
  },
  "links": {
    "nexora_home": "verified-application-route"
  }
}
```

This is an illustrative contract only. It must be refined against NEXORA's actual authenticated identity model, deployed routes, data definitions and user-consent requirements before implementation. Omit any field NEXORA cannot safely and accurately supply.

## 6. Identity and authorization requirements

- Establish whether Phoenix OS and NEXORA will share an identity provider, federate identities, or require separate sessions. The current repositories do not prove that cross-product SSO exists.
- Never assume matching email addresses or usernames prove account ownership.
- Use a server-verified subject mapping with an explicit linking/consent flow if identities differ.
- Authorize every request on the NEXORA side; Phoenix OS UI visibility is not an authorization control.
- Ensure a user cannot request another user's academic records by changing an identifier or URL.
- Keep NEXORA's existing RLS and database grants authoritative for NEXORA-owned data.
- Do not weaken RLS or broaden grants to make integration easier.

## 7. Reliability, privacy and user experience

- Treat NEXORA as an independently deployable dependency.
- Use bounded timeouts, safe retries for idempotent reads, and a visible unavailable/stale state.
- Do not cache sensitive academic data across users. Any server cache must be keyed by verified subject and authorization scope, with a documented TTL and invalidation strategy.
- Minimise returned fields and retention in Phoenix OS.
- Make the source clear in the UI (for example, “From NEXORA”) and link users to the authoritative academic workflow.
- Analytics and Phoenix AI may use only the same authorised, minimised projection; neither may bypass the integration boundary.

## 8. Preconditions before coding the live integration

1. Inspect the live NEXORA Supabase project: schema, exposed Data API schemas, grants, RLS policies, functions, triggers, storage buckets and applied migration history.
2. Inspect NEXORA's current feature-branch and main-branch history, CI results and any deployed Vercel project; resolve which branch is the accepted integration baseline.
3. Verify the NEXORA application URL and deployment ownership. The repository log currently says the Vercel project is not linked.
4. Decide and document the identity relationship between Phoenix OS and NEXORA.
5. Approve the first summary fields and their refresh/retention rules.
6. Implement and test the NEXORA-owned API contract with two-user isolation tests.
7. Only then build the Phoenix OS adapter and UI.

## 9. Acceptance criteria

- Phoenix OS contains no duplicate academic source-of-truth tables or assessment logic.
- Every academic summary is fetched through the approved NEXORA interface and is tied to the authenticated subject.
- Cross-user access tests prove that one user cannot retrieve another user's courses, deadlines, activity or assessment data.
- Phoenix OS handles missing consent, expired sessions, NEXORA downtime, stale data and schema-version mismatch without exposing sensitive details.
- No privileged database key is shipped to a browser or stored in client-visible configuration.
- NEXORA remains fully usable independently of Phoenix OS.
- No production schema, deployment, or identity changes occur without the relevant project owner's explicit approval.


## 11. Live NEXORA Supabase audit snapshot (2026-12-09)

The NEXORA Supabase project `aqdaucnsyznmtlijswem` was reachable and reported `ACTIVE_HEALTHY` (PostgreSQL 17.12). Read-only inspection completed successfully.

- The live `public` schema contains the 16 expected NEXORA tables. All 16 report RLS enabled; the table listing reported zero rows for each at audit time.
- Four migrations are recorded as applied: `20261205193409_nexora_core_foundation`, `20261205193418_nexora_music_and_preferences_rls_fix`, `20261205211453_nexora_security_hardening`, and `20261205211516_nexora_security_fk_indexes`.
- The security advisor returned no lints in this audit.
- The inspected `public` table grants showed `authenticated` privileges, with profile DELETE withheld; no `anon` grants were returned for those public tables.
- The inspected policies scope academic/user-owned records to `auth.uid()` and include matching `WITH CHECK` ownership predicates for writes. Profile policies bind the profile row to the authenticated subject. Music tracks use separate public-or-owner read rules and owner-only writes.
- Two Storage buckets exist: `nexora-avatars` and `nexora-materials`; both were marked private. Object policies restrict operations to the authenticated user's UUID folder.
- The hardening migration creates a non-exposed `private` schema helper for music visibility checks and revokes its direct execution from public client roles.

This is a useful positive baseline, not a complete penetration test or proof of every edge case. No database writes were made. Still outstanding before integration: verify Data API exposed-schema configuration, inspect all relevant functions/triggers/views and storage bucket constraints, and run authenticated two-user tests against the live app/API. A clean advisor result does not replace those tests.

## 10. Current decision

**Proceed now:** build the Phoenix OS Academics navigation/entry-point shell and shared UI foundations, clearly marking the integration as pending until the verified NEXORA URL is known.

**Do not proceed yet:** live academic data, cross-project SSO, direct database access, write actions, or Phoenix AI access to academic records. The evidence needed to design those safely has not yet been verified.


## 12. Vercel deployment audit snapshot (2026-12-09)

A Vercel project named `nexora-dashboard` is now present and linked to the `Phoenix375/NEXORA` repository. It uses the Next.js framework. This updates the older M1 implementation log, which stated that no Vercel project was linked at the time it was written.

- Latest listed deployment: READY, built from `feat/dashboard-m1` at commit `3e45d95a1c3a4ec712e3dbbfc9d6694d953ff6bb`.
- The project also has a READY deployment whose target is `production`, built from `feat/dashboard-m1` at commit `b791a07aa924e28eaf65aa4952c5fc54a61dfbb0`.
- Project domains listed by Vercel include `nexora-dashboard-omega.vercel.app`, `nexora-dashboard-phoenix375-dev.vercel.app`, and a branch-specific preview alias.
- Vercel reports SSO protection enabled for all deployments except custom domains. Password protection is disabled.

The presence of a READY deployment does not establish that it has been accepted as the public production NEXORA application. The production-targeted deployment is pre-existing and was not changed during this audit. Do not promote, roll back, alias, or otherwise modify it without explicit approval. Confirm the canonical user-facing URL and the custom-domain/SSO policy before Phoenix OS links to it.
