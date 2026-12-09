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

## Architecture

The application is a modular monolith: one web application with clear module ownership and shared platform capabilities.

- Each module owns its records, validation and business rules.
- Shared services provide identity, authorization and common platform capabilities.
- Analytics consumes authorised data and derived views; it is not a second source of truth.
- Phoenix AI accesses information through permission-scoped interfaces. Consequential actions require user approval.
- NEXORA remains the source of truth for academic question banks, assessments, attempts, grading and academic learning workflows. Integrate through explicit, versioned contracts rather than duplicating these capabilities.

## Technology foundation

- Web application: Next.js App Router, React and TypeScript.
- Backend and persistence: Phoenix Supabase project, pending completion of read-only schema/security inspection.
- Authentication: not yet connected.
- Deployment: not yet provisioned for Phoenix OS.
- Quality: lint, typecheck and production build scripts are defined; first execution is pending a package install and CI run.

The initial app shell is deliberately independent of live personal data. Do not interpret the preview as connected authentication, database, AI or NEXORA functionality.

## Repository layout

```text
apps/
  web/                  # Phoenix OS web application
  legacy/phase-1/       # Reserved for preserved legacy prototype
docs/
  architecture/
  decisions/
  development/
  security/
  roadmap/
.github/
  ISSUE_TEMPLATE/
```

## Run locally

Requirements: Node.js 22+ and npm 10+.

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js (normally http://localhost:3000).

Useful checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Development principles

- Keep `main` stable.
- Work on focused feature branches and use pull requests for reviewable changes.
- Never commit secrets, service-role keys, access tokens or real user data.
- Make database changes through reviewed migrations.
- Test authorization at the database and application layers.
- Do not describe planned functionality as implemented.
- Do not connect modules directly to another module's private database tables.

## Current implementation status

The initial Next.js application shell is now present under `apps/web`. It includes the seven-module navigation, responsive overview, module placeholder states, and a Phoenix AI workspace panel that clearly identifies itself as disconnected.

Not yet implemented: authentication, persistent data, NEXORA live integration, Phoenix AI service calls, module CRUD workflows, analytics pipelines, and production deployment.

See [System Overview](docs/architecture/system-overview.md), [Module Ownership](docs/architecture/module-ownership.md), [Security Baseline](docs/security/security-baseline.md), and [NEXORA Integration Contract](docs/architecture/nexora-integration-contract.md).
