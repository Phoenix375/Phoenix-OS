# Phoenix OS

Phoenix OS is a personal operating system for managing life, learning, work and personal progress. It is a web application—not a computer operating system.

## Product structure

Phoenix OS is organised into seven modules:

1. Overview
2. Academics
3. Finance
4. Career
5. Personal
6. Life
7. Analytics

**Phoenix AI** is the cross-module intelligence layer, not an eighth module. **NEXORA** is the specialist academic platform integrated through a defined boundary in the Academics module.

## Architecture principles

Phoenix OS is being built as a modular monolith: one web application with explicit module ownership and shared platform capabilities.

- Each module owns its records, validation and business rules.
- Shared services provide identity, authorization and common capabilities.
- Analytics consumes authorised data and derived views; it is not a second source of truth.
- Phoenix AI accesses information through permission-scoped interfaces. Consequential actions require user approval.
- NEXORA remains the source of truth for academic question banks, assessments, attempts, grading and academic learning workflows. Integrate through explicit, versioned contracts rather than duplicating these capabilities.

See [System Overview](docs/architecture/system-overview.md), [Module Ownership](docs/architecture/module-ownership.md), [NEXORA Integration Contract](docs/architecture/nexora-integration-contract.md), and [Technical Discovery](docs/TECHNICAL_DISCOVERY.md).

## Technology

- Next.js App Router, React and TypeScript
- Supabase Auth and PostgreSQL
- Vercel preview deployments
- GitHub Actions for lint, typecheck and production-build checks

## Repository layout

```text
apps/
  web/                  # Phoenix OS web application
docs/
  architecture/         # System boundaries and integration contracts
  security/             # Authentication and security decisions
  BUILD_PLAN.md
  TECHNICAL_DISCOVERY.md
.github/
  workflows/            # Automated quality checks
```

## Run locally

Requirements: Node.js 22+ and npm 10+.

```bash
npm install
cp .env.example apps/web/.env.local
npm run dev
```

Populate `apps/web/.env.local` with a Supabase project URL and publishable key. Never put a service-role key or other secret in a `NEXT_PUBLIC_*` variable or commit local environment files.

Useful checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Implemented foundation

The current feature branch contains:

- Responsive Phoenix OS overview and seven-module navigation shell.
- Daily Phoenix Spark, situational-awareness panels and separate Light / Dark / System appearance modes.
- Supabase Auth password sign-in, password-recovery flow, magic-link sign-in and a Google OAuth sign-in entry point.
- Cookie-backed server-side sessions, PKCE callback, JWT claim verification in Next.js middleware and sign-out.
- A Focus List UI with server actions that read and write the `user_app_settings` table under the authenticated user ID. The table's existence, unique constraint and row-level security policies still require live database verification; cloud persistence must not be treated as verified until that check and an end-to-end test pass.
- GitHub Actions checks for dependency installation, lint, TypeScript and production build.
- A Vercel preview deployment from `build/phoenix-os-foundation`.

## Not yet complete

The preview is an early foundation, not a production-ready operating system. Still to build and verify:

- Complete end-to-end authentication, including Google provider configuration and Supabase redirect allowlisting.
- Verify Focus List persistence, database schema, grants and RLS.
- Persistent owner-controlled profile and Memory Vault, including consent, provenance, export and deletion.
- Functional workflows and persistence for the seven modules.
- Live NEXORA integration after validating its API boundary and authorization model.
- Phoenix AI read/action interfaces with granular permissions, approvals and auditability; voice capture and speech output.
- Analytics pipelines, tests, monitoring and production release hardening.

The current implementation deliberately avoids modifying existing Supabase tables or user data until schema, grants, row-level security, storage policies and integration boundaries are verified.

## Development principles

- Keep `main` stable; develop through focused branches and reviewable pull requests.
- Never commit secrets, access tokens or real user data.
- Make database changes through reviewed, version-controlled migrations.
- Test authorization at both application and database layers.
- Do not describe planned functionality as implemented.
- Do not connect modules directly to another module's private tables.
- Production deployment, database changes and merge to `main` require explicit approval.
