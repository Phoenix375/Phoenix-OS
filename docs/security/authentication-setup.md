# Phoenix OS authentication setup

## Implemented in the application

- Supabase Auth email magic-link sign-in.
- Cookie-backed SSR sessions using `@supabase/ssr`.
- JWT claim verification in Next.js middleware.
- Private application routes redirect unauthenticated visitors to `/login`.
- PKCE callback exchanges the one-time code for a session.
- Sign-out is a POST request.
- Public configuration uses the Supabase publishable key only. No service-role or secret key is used in the browser.

## Preview environment

The Vercel preview branch `build/phoenix-os-foundation` has these encrypted preview-only variables configured:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Production and development targets have not been configured.

## Required Supabase Auth dashboard settings

The Supabase database connection was timing out during schema inspection, and the Supabase connector does not expose Auth URL configuration. Before email sign-in can complete, open the Phoenix Growth OS project Auth URL Configuration settings:

`https://supabase.com/dashboard/project/qnupjgwzyxindriqfmlr/auth/url-configuration`

Set the Site URL to the canonical Phoenix OS origin chosen for the preview or production environment. Add the exact deployed preview callback URL to the Redirect URLs allowlist:

`https://phoenix-1s078txb7-phoenix375-dev.vercel.app/auth/callback`

When a new preview deployment URL is created, add its callback URL too, or configure a narrowly scoped Vercel preview wildcard if supported by the project's Supabase Auth URL allowlist. Do not use an unrestricted redirect wildcard.

## Verification still required

- Complete a real email magic-link sign-in and sign-out round trip.
- Verify unauthenticated access redirects to `/login`.
- Verify session refresh and invalid/expired token behavior.
- Verify the redirect allowlist is configured.
- Inspect existing database tables, RLS, grants, policies and storage before introducing user-owned memory or profile records.

No database schema or user data has been changed by this authentication implementation.
