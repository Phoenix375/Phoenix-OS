# Phoenix OS + NEXORA — Project Control Centre

**Owner:** User  
**Last reviewed:** 2026-12-09  
**Purpose:** A single human-readable dashboard for cross-project status, priorities, dependencies and next actions.

> This is a coordination document, not a live telemetry dashboard. Statuses below are based on repository evidence reviewed on 2026-12-09. Update this file when work is committed, tested, approved or deployed. Do not infer progress from chat plans.

## Executive snapshot

| Project | Current verified stage | Application implementation | Immediate focus |
|---|---|---|---|
| Phoenix OS | Application foundation and preview deployment | Next.js shell, seven-domain navigation and Supabase Auth code on feature branch; latest CI passing and Vercel preview READY | Verify auth end-to-end, inspect DB security, add deterministic builds and tests |
| NEXORA | Infrastructure, discovery, security remediation evidence and planning documentation | Not started according to its current README/backlog | Close remaining security/integration gates, approve design, then scaffold |

## Ownership

| Responsibility | Account | Repository |
|---|---|---|
| Personal life support | Account 1 — Peronal | No project repository |
| Phoenix OS engineering | Account 2 — Work 1 | [Phoenix375/Phoenix-OS](https://github.com/Phoenix375/Phoenix-OS) |
| NEXORA engineering | Account 3 — Work | [Phoenix375/NEXORA](https://github.com/Phoenix375/NEXORA) |
| Academic support and coordination | Account 4 — School | No engineering repository ownership |

See the [Four-Account Operating Charter](../governance/FOUR-ACCOUNT-OPERATING-CHARTER.md).

---

## 1. Phoenix OS

**Repository:** https://github.com/Phoenix375/Phoenix-OS  
**Default branch:** `main`

### Verified status

- [x] GitHub repository exists.
- [x] Initial repository foundation and governance files are committed.
- [x] System overview and module ownership documentation exist.
- [x] Initial roadmap and security baseline exist.
- [ ] Legacy Phase 1 prototype preserved in the GitHub repository.
- [ ] Frontend framework and package manager confirmed.
- [ ] Supabase project/schema/migrations/functions/storage/policies audited.
- [ ] NEXORA integration contracts documented and agreed.
- [x] Application scaffold and CI established on feature branch.
- [x] Initial Supabase authentication implementation committed (end-to-end verification pending).
- [ ] Account lifecycle and cross-user authorization tests completed.
- [ ] Persistent module foundations implemented and tested.

**Status note:** The feature branch now contains a runnable Next.js application shell, Supabase Auth implementation and a READY Vercel preview. It is not production-ready: module workflows are placeholders, Focus List data is browser-local, AI is not connected, and authentication still needs an end-to-end test. The previously inspected ZIP remains a legacy localStorage prototype and is not treated as the current application source.

### Priority backlog

| Priority | Work item | Why it matters | Exit evidence |
|---|---|---|---|
| P0 | Complete Supabase Auth redirect setup and end-to-end verification | Prove sign-in, protected routes, session refresh and sign-out | Verified email magic-link round trip and route tests |
| P0 | Audit the actual Phoenix Supabase environment | Establish the real schema, access controls, grants, storage and function state | Audited schema/security report and tested authorization |
| P0 | Add lockfile and deterministic CI | Make dependency installation reproducible | Committed lockfile and `npm ci` checks pass |
| P0 | Add automated application and authorization tests | Prevent regressions and cross-user data exposure | Unit/integration/e2e checks pass in CI |
| P1 | Build owner-controlled Memory Vault | Establish trustworthy personal context and user control | Persisted CRUD, consent, provenance, export/delete and two-user tests |
| P1 | Implement shared identity/security foundation | Required before storing real personal or financial data | Auth lifecycle, authorization and cross-user tests pass |
| P1 | Deliver module foundations incrementally | Build the seven-module experience without a monolithic UI | Module acceptance checks and tests pass |

### Phoenix OS module ownership

1. Overview
2. Academics — NEXORA integration surface; NEXORA retains academic domain logic.
3. Finance
4. Career
5. Personal
6. Life
7. Analytics

Phoenix AI is a cross-module intelligence layer, not an eighth module. Consequential actions require user approval and permission-scoped interfaces.

---

## 2. NEXORA

**Repository:** https://github.com/Phoenix375/NEXORA  
**Default branch:** `main`  
**Supabase project reference:** `aqdaucnsyznmtlijswem`

### Verified status

- [x] GitHub repository exists.
- [x] Product README and development blueprint exist.
- [x] Architecture decision and engineering documentation exist.
- [x] Implementation backlog exists.
- [x] Discovery audit is documented.
- [x] Two database security-remediation migrations are recorded in the backlog.
- [ ] Real authenticated API and Storage session tests completed.
- [ ] Data API exposure and DELETE-path API tests completed.
- [ ] Formal penetration testing completed.
- [ ] Username identity bridge and account recovery policy finalized.
- [ ] Information architecture and design system approved.
- [ ] Next.js application scaffold committed.
- [ ] CI and Vercel preview pipeline working.
- [ ] Application workflows implemented and tested.

**Status note:** NEXORA's README states that its infrastructure foundation is initialized, its development blueprint is drafted for approval, and application implementation has not started. The backlog says M0 discovery is closed conditionally for transition to M1, but this is not production approval. It explicitly carries forward real Auth/Data/Storage API tests, Data API exposure verification, DELETE-path tests and formal penetration testing. Do not interpret the existence of Supabase migrations or RLS-enabled tables as complete security certification.

### Priority backlog

| Priority | Work item | Why it matters | Exit evidence |
|---|---|---|---|
| P0 | Close remaining security validation gates | Database-level remediation is not equivalent to end-to-end API security | Real authenticated API/Storage, exposure, DELETE-path and penetration-test evidence |
| P0 | Resolve username identity bridge and recovery policy | Needed before safe username/password authentication | Reviewed design, abuse protections and recovery rules |
| P0 | Review information architecture and design system | The blueprint requires user approval before application implementation | Approved core journeys, screens and responsive design rules |
| P0 | Scaffold Next.js + TypeScript application | First application code milestone | Clean install, lint, typecheck, tests and production build pass |
| P0 | Establish CI and Vercel preview workflow | Make delivery reproducible and reviewable | PR checks and isolated preview deployment verified |
| P0 | Implement authentication, courses and materials foundations | Establish the core authenticated learning experience | End-to-end user-owned CRUD and two-user isolation tests |
| P0 | Build objective and theory assessment lifecycles | Core academic value of NEXORA | Start, save, submit, score/mark and review tests pass |
| P0 | Validate music sources before publishing playback | Avoid presenting unavailable or unlicensed tracks as playable | Per-track source, availability and playback verification |
| P1 | Solutions, explanations and reports | Complete the learning feedback loop | Reports reconcile to persisted attempts and reveal rules |
| P1 | AI tutor and question generation | Add grounded, validated AI assistance | Secure server-side runtime, source provenance and quality tests |
| P1 | Calendar and analytics | Add supporting study workflows after core platform | OAuth/privacy tests and explicit sync/consent states |
| P2 | Brand asset refinement | Polish after usability and core delivery | Approved, optimized and versioned assets |

Refer to the [NEXORA implementation backlog](https://github.com/Phoenix375/NEXORA/blob/main/docs/IMPLEMENTATION_BACKLOG.md) for task IDs, dependencies and acceptance criteria.

---

## 3. Cross-project dependencies

| Dependency | Owner(s) | Required decision or evidence |
|---|---|---|
| Shared identity and account model | Account 2 + Account 3 | Agree on identity ownership, session trust boundaries and account lifecycle |
| NEXORA integration into Phoenix Academics | Account 2 + Account 3 | Versioned API/interface, data ownership, error handling and authorization |
| User consent and data permissions | Account 2 + Account 3 | Explicit rules for what Phoenix AI can read and what actions require confirmation |
| Academic records and analytics | Account 3 | NEXORA remains authoritative for assessments, attempts, grades and academic reports |
| Security and privacy | Both engineering accounts | Independent project audits and cross-user authorization tests |

Do not create shared database tables or cross-project write access merely for convenience. Document the system boundary and threat model first.

## 4. Current recommended sequence

1. **NEXORA:** finish the remaining security validation gates and close the identity/recovery design questions already identified in its backlog.
2. **Phoenix OS:** complete source/prototype inventory and Supabase discovery; establish the real baseline before scaffolding.
3. **Together:** agree on the shared identity and NEXORA integration contract without merging project ownership.
4. **NEXORA:** obtain approval of core UX/design and begin the Next.js foundation only after the blueprint gate is satisfied.
5. **Phoenix OS:** confirm its stack and implement its own platform foundation after discovery.
6. **Both:** require automated tests, security checks and user approval before production use.

This sequence is a recommended coordination plan, not a claim that the work has been authorized or completed.

## 5. Decision register

Record material decisions here or link to a dated decision record.

| Date | Decision | Owner | Record |
|---|---|---|---|
| 2026-12-09 | Four ChatGPT accounts assigned separate personal, Phoenix OS, NEXORA and academic responsibilities | User | [Operating Charter](../governance/FOUR-ACCOUNT-OPERATING-CHARTER.md) |
| 2026-12-09 | Phoenix OS and NEXORA remain separate repositories and product domains | User | [Operating Charter](../governance/FOUR-ACCOUNT-OPERATING-CHARTER.md) |

## 6. Update protocol

Whenever an account completes work:

1. Commit the change to the correct repository.
2. Run the relevant tests and record the result.
3. Update the project's own backlog or milestone document.
4. Update this dashboard if the cross-project status, priority, dependency or next action changed.
5. State exactly what is committed, tested and deployed; do not combine those statuses.

Suggested status labels: **Not started**, **In progress**, **Blocked**, **Implemented**, **Tested**, **Deployed**. Use evidence links for every status beyond planning.

## 7. Weekly review

At each weekly review, answer:
- What changed in Phoenix OS?
- What changed in NEXORA?
- Which P0 item is now complete?
- What is blocked and who owns the resolution?
- Did a shared boundary or integration decision change?
- What are the three most important next actions?

Keep this dashboard concise and evidence-based. Detailed implementation tasks belong in each project's own backlog.
