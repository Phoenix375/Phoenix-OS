import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    if (request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/auth")) return response;
    const destination = request.nextUrl.clone();
    destination.pathname = "/login";
    destination.searchParams.set("setup", "missing");
    return NextResponse.redirect(destination);
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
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
    return NextResponse.redirect(destination);
  }

  // Password recovery needs an authenticated session on /login?recovery=1.
  // Keep that session on the recovery screen until the new password is saved.
  if (data?.claims && isLogin && !isRecovery) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/";
    destination.search = "";
    return NextResponse.redirect(destination);
  }

  return response;
}
