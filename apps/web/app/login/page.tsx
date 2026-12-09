"use client";

import { FormEvent, useState } from "react";
import { createClient } from "../../lib/supabase/client";
import "./login.css";

export default function LoginPage() {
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
        options: { emailRedirectTo: redirectTo.toString(), shouldCreateUser: true },
      });
      if (error) throw error;
      setMessage("Check your email for a secure sign-in link. You can close this page after opening it.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send a sign-in link. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-shell">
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
