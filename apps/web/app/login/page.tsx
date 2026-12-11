"use client";

import { FormEvent, useEffect, useState } from "react";
import { createClient } from "../../lib/supabase/client";
import "./login.css";

type ThemePreference = "system" | "light" | "dark";

export default function LoginPage() {
  const [themePreference, setThemePreference] = useState<ThemePreference>("system");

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
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function sendLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const redirectTo = new URL("/auth/callback", window.location.origin);
      const next = new URLSearchParams(window.location.search).get("next");
      if (next?.startsWith("/") && !next.startsWith("//")) redirectTo.searchParams.set("next", next);
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: redirectTo.toString(), shouldCreateUser: false },
      });
      if (error) throw error;
      setMessage("Check your email for a secure sign-in link. You can close this page after opening it.");
    } catch (error) {
      const detail = error instanceof Error ? error.message : "";
      if (/rate limit exceeded|over_email_send_rate_limit/i.test(detail)) {
        setMessage("Phoenix’s email service has reached its hourly sending limit. Your account is already registered and confirmed. Please don’t keep requesting links — email delivery needs to be configured before sign-in can work reliably.");
      } else if (/user not found|no user/i.test(detail)) {
        setMessage("This email does not have a Phoenix account yet. Ask the workspace owner to create your account.");
      } else {
        setMessage(detail || "Unable to send a sign-in link. Please try again later.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-shell">
      <button type="button" className="login-theme-toggle" onClick={cycleTheme} aria-label={`Appearance is ${themePreference}. Switch appearance.`}><span aria-hidden="true">{themePreference === "dark" ? "☾" : themePreference === "light" ? "☀" : "◐"}</span> {themePreference === "system" ? "System" : themePreference === "light" ? "Light" : "Dark"}</button>
      <section className="login-card">
        <div className="login-mark">✳</div>
        <p className="login-eyebrow">YOUR PERSONAL OPERATING SYSTEM</p>
        <h1>Return to <em>your world.</em></h1>
        <p className="login-copy">Sign in to your private Phoenix workspace. We’ll send a one-time link to your email.</p>
        <form onSubmit={sendLink}>
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          <button type="submit" disabled={busy || !email.trim()}>{busy ? "Sending secure link…" : "Email me a sign-in link"} <span>↗</span></button>
        </form>
        {message && <p className="login-message" role="status">{message}</p>}
        <p className="login-privacy">PRIVATE BY DESIGN <i>·</i> YOUR DATA STAYS YOURS</p>
      </section>
    </main>
  );
}
