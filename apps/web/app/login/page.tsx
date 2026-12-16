"use client";

import { FormEvent, useEffect, useState } from "react";
import { createClient } from "../../lib/supabase/client";
import { safeInternalPath } from "@/lib/safe-redirect";
import "./login.css";

type ThemePreference = "system" | "light" | "dark";
type AuthMode = "password" | "magic" | "recovery";

export default function LoginPage() {
  const [themePreference, setThemePreference] = useState<ThemePreference>("system");
  const [mode, setMode] = useState<AuthMode>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("phoenix-theme");
    const initial: ThemePreference = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
    setThemePreference(initial);
    const applyCurrent = () => {
      const current = window.localStorage.getItem("phoenix-theme") ?? "system";
      const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const resolved = current === "system" ? (dark ? "dark" : "light") : current;
      document.documentElement.dataset.theme = resolved;
      document.documentElement.dataset.themePreference = current;
    };
    applyCurrent();
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener?.("change", applyCurrent);
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== "phoenix-theme") return;
      const next: ThemePreference = event.newValue === "light" || event.newValue === "dark" || event.newValue === "system" ? event.newValue : "system";
      setThemePreference(next);
      applyCurrent();
    };
    window.addEventListener("storage", handleStorage);
    if (new URLSearchParams(window.location.search).get("recovery") === "1") {
      setMode("recovery");
      setMessage("Choose a new password for your Phoenix account.");
    }
    if (new URLSearchParams(window.location.search).get("error") === "auth_callback") {
      setMessage("That sign-in or recovery link is invalid or has expired. Request a fresh link.");
    }
    return () => {
      media.removeEventListener?.("change", applyCurrent);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  function cycleTheme() {
    const next: ThemePreference = themePreference === "system" ? "light" : themePreference === "light" ? "dark" : "system";
    window.localStorage.setItem("phoenix-theme", next);
    setThemePreference(next);
    const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = next === "system" ? (dark ? "dark" : "light") : next;
    document.documentElement.dataset.themePreference = next;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const supabase = createClient();
    try {
      if (mode === "password") {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        const next = new URLSearchParams(window.location.search).get("next");
        window.location.assign(safeInternalPath(next, window.location.origin));
        return;
      }
      if (mode === "magic") {
        const redirectTo = new URL("/auth/callback", window.location.origin);
        const next = new URLSearchParams(window.location.search).get("next");
        const safeNext = safeInternalPath(next, window.location.origin);
        if (safeNext !== "/") redirectTo.searchParams.set("next", safeNext);
        const { error } = await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: { emailRedirectTo: redirectTo.toString(), shouldCreateUser: false },
        });
        if (error) throw error;
        setMessage("If this email belongs to a Phoenix account, a secure sign-in link will arrive when email delivery is available.");
        return;
      }
      if (password.length < 10) {
        setMessage("Use at least 10 characters for your new password.");
        return;
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      window.location.assign("/");
    } catch (error) {
      const detail = error instanceof Error ? error.message : "";
      if (/rate limit exceeded|over_email_send_rate_limit/i.test(detail)) {
        setMessage("Phoenix’s email service has reached its sending limit. Password sign-in still works; password recovery needs the email service fixed.");
      } else if (/invalid login credentials/i.test(detail)) {
        setMessage("Those sign-in details weren't recognised. Check your password or use “Forgot password?” to reset it.");
      } else if (/email not confirmed/i.test(detail)) {
        setMessage("This account still needs email verification. We need to restore Phoenix email delivery before it can sign in.");
      } else {
        setMessage(detail || "Phoenix couldn't complete that request. Please try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function signInWithGoogle() {
    setBusy(true);
    setMessage("");
    try {
      const redirectTo = new URL("/auth/callback", window.location.origin);
      const next = new URLSearchParams(window.location.search).get("next");
      const safeNext = safeInternalPath(next, window.location.origin);
      if (safeNext !== "/") redirectTo.searchParams.set("next", safeNext);
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: redirectTo.toString() },
      });
      if (error) throw error;
    } catch (error) {
      const detail = error instanceof Error ? error.message : "";
      setMessage(detail || "Google sign-in couldn't be started. Please try again.");
      setBusy(false);
    }
  }

  async function requestPasswordReset() {
    if (!email.trim()) {
      setMessage("Enter your account email first, then choose “Forgot password?”.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const redirectTo = new URL("/auth/callback", window.location.origin);
      redirectTo.searchParams.set("next", "/login?recovery=1");
      const { error } = await createClient().auth.resetPasswordForEmail(email.trim(), { redirectTo: redirectTo.toString() });
      if (error) throw error;
      setMessage("If this email belongs to a Phoenix account, a password-reset link will be sent when email delivery is available.");
    } catch (error) {
      const detail = error instanceof Error ? error.message : "";
      setMessage(/rate limit exceeded|over_email_send_rate_limit/i.test(detail)
        ? "Phoenix email delivery is currently rate-limited. Password recovery will work once custom SMTP is configured."
        : detail || "Unable to request a password reset right now.");
    } finally {
      setBusy(false);
    }
  }

  const title = mode === "recovery" ? "Set a new password." : "Return to your world.";
  const copy = mode === "recovery"
    ? "Choose a strong password to secure your private Phoenix workspace."
    : mode === "magic"
      ? "Use a one-time sign-in link sent to your registered email address."
      : "Sign in to your private Phoenix workspace.";

  return (
    <main className="login-shell">
      <button type="button" className="login-theme-toggle" onClick={cycleTheme} aria-label={`Appearance is ${themePreference}. Switch appearance.`}><span aria-hidden="true">{themePreference === "dark" ? "☾" : themePreference === "light" ? "☀" : "◐"}</span> {themePreference === "system" ? "System" : themePreference === "light" ? "Light" : "Dark"}</button>
      <section className="login-card">
        <div className="login-mark">✳</div>
        <p className="login-eyebrow">YOUR PERSONAL OPERATING SYSTEM</p>
        <h1>{mode === "recovery" ? title : <>Return to <em>your world.</em></>}</h1>
        <p className="login-copy">{copy}</p>
        <form onSubmit={submit}>
          {mode !== "recovery" && <>
            <label htmlFor="email">Email address</label>
            <input id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </>}
          {mode !== "magic" && <>
            <label htmlFor="password">{mode === "recovery" ? "New password" : "Password"}</label>
            <input id="password" type="password" autoComplete={mode === "recovery" ? "new-password" : "current-password"} required minLength={mode === "recovery" ? 10 : 1} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === "recovery" ? "At least 10 characters" : "Your password"} />
          </>}
          <button type="submit" disabled={busy || (mode !== "recovery" && !email.trim()) || (mode !== "magic" && !password)}>{busy ? "Please wait…" : mode === "recovery" ? "Save new password" : mode === "magic" ? "Email me a sign-in link" : "Sign in securely"} <span>↗</span></button>
        </form>
        {mode === "password" && <button type="button" className="login-google-button" onClick={signInWithGoogle} disabled={busy}><span aria-hidden="true">G</span> Continue with Google</button>}
        {mode === "password" && <div className="login-auth-links"><button type="button" onClick={requestPasswordReset} disabled={busy}>Forgot password?</button><button type="button" onClick={() => { setMode("magic"); setMessage(""); }}>Use an email sign-in link</button></div>}
        {mode === "magic" && <div className="login-auth-links"><button type="button" onClick={() => { setMode("password"); setMessage(""); }}>Back to password sign-in</button></div>}
        {mode === "recovery" && <div className="login-auth-links"><button type="button" onClick={() => { setMode("password"); setPassword(""); setMessage(""); window.history.replaceState({}, "", "/login"); }}>Back to sign in</button></div>}
        {message && <p className="login-message" role="status">{message}</p>}
        <p className="login-privacy">PRIVATE BY DESIGN <i>·</i> YOUR DATA STAYS YOURS</p>
      </section>
    </main>
  );
}
