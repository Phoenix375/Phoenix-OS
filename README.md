# Phoenix OS

Phoenix OS is a personal life-management platform. It is **not** a computer operating system.

## Product structure

Phoenix OS is organised into seven modules:

1. Overview
2. Academics
3. Finance
4. Career
5. Personal
6. Life
7. Analytics

**Phoenix AI** is a cross-module intelligence layer, not an eighth module. **NEXORA** is the specialist academic platform integrated into the Academics module.

## Architecture direction

The initial architecture direction is a modular monolith: one application boundary with clear module ownership, shared identity and common infrastructure. Avoid premature microservices.

- Each module owns its records, validation and business rules.
- Shared services provide identity, authorization and common platform capabilities.
- Analytics consumes authorised data and derived views; it is not a second source of truth.
- Phoenix AI accesses information through permission-scoped interfaces. Consequential actions require user approval.
- NEXORA remains the source of truth for academic question banks, assessments, attempts, grading and academic learning workflows. Integrate through explicit, versioned contracts rather than duplicating these capabilities.

## Proposed technology direction

- Frontend: TypeScript + React (to be confirmed before bootstrapping).
- Backend and persistence: Supabase / PostgreSQL (subject to schema and security audit).
- Authentication: Supabase Auth (to be confirmed).
- Quality: automated tests, type checking, linting and GitHub Actions.
- Deployment: select after the application foundation is validated.

These are architectural proposals, not claims that the stack is already implemented.

## Repository layout

```text
apps/
  web/                  # Main web application (to be bootstrapped)
  legacy/phase-1/       # Preserved original prototype, if migrated
packages/
  shared/               # Shared types, validation and utilities
  ui/                   # Shared UI foundations
supabase/
  migrations/           # Ordered, version-controlled SQL migrations
  seed/                 # Safe development seed data
docs/
  architecture/
  decisions/
  development/
  security/
  roadmap/
.github/
  ISSUE_TEMPLATE/
```

## Development principles

- Keep `main` stable.
- Work on focused branches such as `feat/platform-shell`, `feat/auth-foundation` and `docs/security-model`.
- Use pull requests for reviewable changes.
- Never commit secrets, service-role keys, access tokens or real user data.
- Make database changes through reviewed migrations.
- Test authorization at the database and application layers.
- Do not describe planned functionality as implemented.

## Current status

This repository is the foundation for a structured rebuild. The existing Phase 1 prototype is a legacy reference, not the production application. Before application code is introduced, inspect the source project and Supabase schema, confirm the stack, define module contracts, and establish CI and local development.

See [System Overview](docs/architecture/system-overview.md), [Module Ownership](docs/architecture/module-ownership.md), [Security Baseline](docs/security/security-baseline.md), and [Initial Roadmap](docs/roadmap/initial-roadmap.md).
