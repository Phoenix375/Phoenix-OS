# Security Baseline

Security must be designed and tested before real personal or financial data is introduced.

## Identity and access

- Use a managed authentication flow with secure session handling.
- Enforce least privilege for application and database roles.
- Treat client-side route guards as user experience only, never as the security boundary.
- Verify ownership and authorization on every sensitive read and write.
- Test that one user cannot access another user's records.

## Supabase and PostgreSQL

- Enable Row Level Security on tables containing user-scoped data.
- Review every policy for both intended access and unintended access.
- Review database grants separately from RLS policies.
- Keep service-role credentials server-side only; never expose them in browser code.
- Apply schema changes through version-controlled migrations.
- Use non-production data for local development and automated tests.

## Secrets and configuration

- Commit only placeholder environment templates.
- Keep real credentials in local environment files or the deployment provider's secret manager.
- Rotate credentials immediately if exposed.
- Never include tokens, passwords or private user data in logs or issue reports.

## Verification checklist

- [ ] Inventory tables, views, functions and storage buckets.
- [ ] Confirm RLS is enabled where user data is stored.
- [ ] Review policies and grants independently.
- [ ] Test unauthenticated access.
- [ ] Test same-user access.
- [ ] Test cross-user denial.
- [ ] Test privileged server operations.
- [ ] Review storage access policies.
- [ ] Check logs and error messages for sensitive data leakage.
- [ ] Document backup, recovery and incident procedures.

A count of enabled RLS policies alone is not evidence that the database is secure.
