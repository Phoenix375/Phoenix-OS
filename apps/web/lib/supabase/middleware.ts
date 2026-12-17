import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PRIVATE_NO_STORE = "private, no-store, max-age=0";

function preserveSession(response: NextResponse, destination: NextResponse) {
  // A redirect must carry any rotated or cleared Supabase cookies too.
  response.cookies.getAll().forEach((cookie) => destination.cookies.set(cookie));
  for (const name of ["cache-control", "expires", "pragma"]) {
    const value = response.headers.get(name);
    if (value) destination.headers.set(name, value);
  }
  destination.headers.set("Cache-Control", PRIVATE_NO_STORE);
  return destination;
}

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  response.headers.set("Cache-Control", PRIVATE_NO_STORE);

  // Developer preview: let the owner inspect the dashboard without signing in.
  // This is deliberately limited to the root dashboard on this exact Vercel Preview
  // branch. API routes, server actions, and all non-preview deployments stay protected.
  const isOwnerDevelopmentPreview =
    process.env.VERCEL_ENV === "preview" &&
    process.env.VERCEL_GIT_COMMIT_REF === "build/phoenix-os-foundation" &&
    request.nextUrl.pathname === "/";
  if (isOwnerDevelopmentPreview) return response;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    if (request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/auth")) return response;
    const destination = request.nextUrl.clone();
    destination.pathname = "/login";
    destination.searchParams.set("setup", "missing");
    return preserveSession(response, NextResponse.redirect(destination));
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
        response.headers.set("Cache-Control", PRIVATE_NO_STORE);
      },
    },
  });

  // Verify the JWT with Supabase Auth; do not trust a cookie-only session read.
  const { data } = await supabase.auth.getClaims();
  const isLogin = request.nextUrl.pathname === "/login";
  const isRecovery = isLogin && request.nextUrl.searchParams.get("recovery") === "1";
  const isAuthCallback = request.nextUrl.pathname.startsWith("/auth");

  if (!data?.claims && !isLogin && !isAuthCallback) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/login";
    destination.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    return preserveSession(response, NextResponse.redirect(destination));
  }

  // Password recovery needs an authenticated session on /login?recovery=1.
  // Keep that session on the recovery screen until the new password is saved.
  if (data?.claims && isLogin && !isRecovery) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/";
    destination.search = "";
    return preserveSession(response, NextResponse.redirect(destination));
  }

  return response;
}
