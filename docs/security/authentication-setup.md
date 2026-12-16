# Phoenix OS authentication setup

## Implemented in the application

- Supabase Auth password sign-in.
- Password recovery request and password update after a valid recovery callback.
- Email magic-link sign-in, configured not to create new accounts from the login screen.
- Google OAuth sign-in entry point using `signInWithOAuth({ provider: "google" })`.
- Cookie-backed SSR sessions using `@supabase/ssr`.
- JWT claim verification in Next.js middleware.
- Private application routes redirect unauthenticated visitors to `/login`.
- PKCE callback exchanges the one-time code for a session.
- Sign-out is a POST request.
- Public configuration uses the Supabase publishable key only. No service-role or secret key is used in the browser.

**Important:** The presence of the Google button and OAuth call does not mean Google sign-in is active. Google Cloud OAuth credentials and the Supabase Google provider must be configured, then the complete sign-in round trip must be tested.

## Preview environment

The Vercel preview branch `build/phoenix-os-foundation` has these encrypted preview-only variables configured:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Production and development targets have not been confirmed configured.

Current inspected preview:
`https://phoenix-1fqxluqx4-phoenix375-dev.vercel.app`

## Configure Supabase Auth redirect URLs

Open the Phoenix Growth OS project [Auth URL Configuration](https://supabase.com/dashboard/project/qnupjgwzyxindriqfmlr/auth/url-configuration).

Keep the Site URL set to the intended canonical application origin. Do not set it to a temporary preview URL as a permanent production choice.

Add this exact preview callback URL to the Redirect URLs allowlist:

`https://phoenix-1fqxluqx4-phoenix375-dev.vercel.app/auth/callback`

When a new preview URL is created, add its exact callback URL too. Do not use an unrestricted redirect wildcard.

## Configure Google OAuth

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select the Phoenix OS Google Cloud project.
3. Configure Google Auth Platform / OAuth consent screen. During testing, use External and add the owner's Google account as a test user if Google requires it.
4. Create an OAuth Client ID with application type **Web application**.
5. Under Google's **Authorized redirect URIs**, add the Supabase Auth callback—not the Phoenix application callback:

   `https://qnupjgwzyxindriqfmlr.supabase.co/auth/v1/callback`

6. Copy the generated Client ID and Client Secret.
7. In the Supabase dashboard, open Authentication → Providers → Google, enable Google, enter the Client ID and Client Secret, and save.
8. Keep the Client Secret in Google's/Supabase's secure configuration UI. Never commit it, place it in a public environment variable, or paste it into chat.
9. Test the Google sign-in button on the current Vercel preview. Confirm it returns to `/auth/callback`, creates a valid session and reaches the requested workspace route.

The Google provider is not considered configured until steps 1–8 are completed and the end-to-end test passes.

## Email delivery

Resend API key creation alone does not configure Supabase Auth email delivery. Resend's SMTP service requires a verified sending domain for normal production sending. Keep the existing Supabase email provider secure; do not disable verification or weaken rate limits as a workaround.

## Verification still required

- Complete a real password sign-in and sign-out round trip.
- Complete a real Google OAuth sign-in and sign-out round trip.
- Verify password recovery after email delivery is restored.
- Verify magic-link sign-in after email delivery is restored.
- Verify unauthenticated access redirects to `/login`.
- Verify session refresh and invalid/expired token behavior.
- Verify redirect allowlisting.
- Inspect existing database tables, RLS, grants, policies and storage before introducing profile, memory or other user-owned records.

No database schema or user data is changed by this authentication implementation.
