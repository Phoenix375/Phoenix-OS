# Initial Roadmap

## Milestone 0 — Repository foundation

- [x] Create the GitHub repository.
- [x] Establish the initial architecture and module ownership documentation.
- [ ] Import and preserve the Phase 1 prototype as a clearly labelled legacy reference.
- [ ] Confirm repository visibility and collaboration settings.
- [ ] Confirm frontend framework, package manager and deployment target.
- [ ] Add CI checks and branch protection.

## Milestone 1 — Technical discovery

- [ ] Audit the current Phoenix OS frontend and all available source files.
- [ ] Inspect the Supabase project, schema, migrations, functions, storage and policies.
- [ ] Review database grants and test RLS behavior; do not infer security from policy counts.
- [ ] Inspect NEXORA's current architecture and define integration contracts.
- [ ] Record verified current state separately from intended design.

## Milestone 2 — Platform foundation

- [ ] Bootstrap the selected web application.
- [ ] Establish shared design tokens and accessible UI foundations.
- [ ] Implement authentication and account lifecycle.
- [ ] Define user/profile ownership and authorization model.
- [ ] Add database migrations, seed strategy and automated tests.
- [ ] Establish logging, error handling and backup/recovery practices.

## Milestone 3 — Module delivery

Build and validate module boundaries incrementally, starting with the platform shell and the first-release priorities agreed with the product owner.

## Milestone 4 — Phoenix AI and integrations

- [ ] Define permission-scoped AI read interfaces.
- [ ] Define narrowly scoped action interfaces and approval requirements.
- [ ] Implement the NEXORA integration using documented, versioned contracts.
- [ ] Add auditability and failure/retry behavior.

## Release gate

Do not introduce real personal or financial data until authentication, authorization, RLS, grants, backups and cross-user isolation have been tested.
