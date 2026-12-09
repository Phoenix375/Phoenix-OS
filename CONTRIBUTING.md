# Contributing

## Workflow

1. Sync `main`.
2. Create a focused branch: `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>` or `chore/<short-name>`.
3. Make a small, coherent change.
4. Run the relevant checks and tests.
5. Open a pull request with context, testing evidence and any security or migration implications.
6. Merge only after required checks pass and review feedback is resolved.

## Standards

- Prefer readable, maintainable TypeScript.
- Keep module-specific business logic inside its owning module.
- Validate untrusted input at system boundaries.
- Enforce authorization server-side and in PostgreSQL policies where appropriate.
- Do not put secrets in source code, logs, screenshots or issues.
- Add or update tests when behavior changes.
- Database changes must use ordered migrations and include rollback considerations where practical.

## Commit messages

Use concise conventional prefixes, for example:

- `feat: add account profile foundation`
- `fix: prevent cross-user record access`
- `docs: clarify NEXORA integration boundary`
- `chore: configure continuous integration`
