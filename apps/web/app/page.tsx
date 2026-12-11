"use client";

import { useEffect, useState } from "react";
import FocusList from "./focus-list";

const modules = [
  { id: "overview", label: "Overview", icon: "⌂", detail: "Your life, in one view", status: "HOME" },
  { id: "personal", label: "Personal", icon: "✧", detail: "Identity, goals and habits", status: "FOUNDATION" },
  { id: "academics", label: "Academics", icon: "▤", detail: "Learning and NEXORA", status: "INTEGRATION PENDING" },
  { id: "finance", label: "Finance", icon: "◈", detail: "Money and decisions", status: "COMING INTO FOCUS" },
  { id: "career", label: "Career", icon: "↗", detail: "Work and opportunities", status: "COMING INTO FOCUS" },
  { id: "life", label: "Life", icon: "◷", detail: "Plans and everyday life", status: "COMING INTO FOCUS" },
  { id: "analytics", label: "Insights", icon: "⌁", detail: "Patterns and progress", status: "COMING INTO FOCUS" },
] as const;

type ModuleId = (typeof modules)[number]["id"];
type ThemePreference = "system" | "light" | "dark";

function applyTheme(preference: ThemePreference) {
  const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  document.documentElement.dataset.theme = preference === "system" ? (systemDark ? "dark" : "light") : preference;
  document.documentElement.dataset.themePreference = preference;
}

export default function Home() {
  const [active, setActive] = useState<ModuleId>("overview");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [themePreference, setThemePreference] = useState<ThemePreference>("system");

  useEffect(() => {
    const stored = window.localStorage.getItem("phoenix-theme");
    const preference: ThemePreference = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
    if (preference !== themePreference) setThemePreference(preference);
    applyTheme(preference);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if ((window.localStorage.getItem("phoenix-theme") ?? "system") === "system") applyTheme("system");
    };
    media.addEventListener?.("change", handleSystemChange);
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== "phoenix-theme") return;
      const next: ThemePreference = event.newValue === "light" || event.newValue === "dark" || event.newValue === "system" ? event.newValue : "system";
      setThemePreference(next);
      applyTheme(next);
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      media.removeEventListener?.("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, [themePreference]);

  function cycleTheme() {
    const next: ThemePreference = themePreference === "system" ? "light" : themePreference === "light" ? "dark" : "system";
    window.localStorage.setItem("phoenix-theme", next);
    setThemePreference(next);
    applyTheme(next);
  }
  const current = modules.find((item) => item.id === active) ?? modules[0];
  const today = new Date();
  const weekday = new Intl.DateTimeFormat("en", { weekday: "long" }).format(today).toUpperCase();
  const day = new Intl.DateTimeFormat("en", { day: "2-digit" }).format(today);
  const month = new Intl.DateTimeFormat("en", { month: "2-digit" }).format(today);

  return (
    <main className="phoenix-shell">
      <aside className={mobileNavOpen ? "sidebar sidebar-open" : "sidebar"}>
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setActive("overview"); setMobileNavOpen(false); }}>
          <span className="brand-symbol"><span>✳</span></span>
          <span className="brand-copy"><strong>PHOENIX</strong><small>PERSONAL OPERATING SYSTEM</small></span>
        </a>
        <div className="side-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {modules.map((item) => (
            <button key={item.id} type="button" className={active === item.id ? "side-link selected" : "side-link"} data-domain={item.id} onClick={() => { setActive(item.id); setMobileNavOpen(false); }}>
              <span className="side-icon">{item.icon}</span><span>{item.label}</span>
              {item.id === "academics" && <span className="side-badge">NEXORA</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <button type="button" className="side-ai" onClick={() => setAssistantOpen(true)}>
          <span className="side-ai-orb">✳</span><span><strong>Talk to Phoenix</strong><small>Your personal intelligence</small></span><span className="side-ai-arrow">↗</span>
        </button>
        <div className="sidebar-profile"><div className="profile-avatar">P</div><div><strong>Your workspace</strong><small>Personal space</small></div><form action="/auth/signout" method="post"><button className="profile-signout" type="submit">Sign out ↗</button></form></div>
        <div className="sidebar-foot">PRIVATE BY DESIGN <span>·</span> PHOENIX OS</div>
      </aside>

      <section className="main-shell">
        <header className="topbar">
          <div className="topbar-left"><button className="mobile-menu" onClick={() => setMobileNavOpen(!mobileNavOpen)} aria-label="Toggle navigation">☰</button><span className="top-context">YOUR SPACE <i>/</i> {current.label.toUpperCase()}</span></div>
          <div className="topbar-right"><span className="system-status"><i /> SYSTEM FOUNDATION</span><button type="button" className="theme-toggle" onClick={cycleTheme} aria-label={`Appearance is ${themePreference}. Switch appearance.`} title="Cycle appearance: System, Light, Dark"><span aria-hidden="true">{themePreference === "dark" ? "☾" : themePreference === "light" ? "☀" : "◐"}</span><span className="theme-toggle-label">{themePreference === "system" ? "System" : themePreference === "light" ? "Light" : "Dark"}</span><span className="theme-toggle-caret" aria-hidden="true">⌄</span></button><button className="top-ai" onClick={() => setAssistantOpen(true)}><span>✳</span> Open Phoenix AI <kbd>⌘ K</kbd></button></div>
        </header>

        <div className="page-content">
          {active === "overview" ? (
            <>
              <div className="welcome-line"><div><div className="overline">{weekday} · YOUR PERSONAL SPACE</div><h1>Your life, <em>in sync.</em></h1><p className="welcome-sub">A clearer picture of where you are, what matters, and what comes next.</p></div><div className="date-stamp"><span>PHOENIX OS</span><strong>{day} <i>/</i> {month}</strong><small>YOUR LOCAL DATE</small></div></div>

              <section className="twin-hero">
                <div className="twin-copy"><div className="live-label"><span className="pulse-dot" /> THE PERSONAL INTELLIGENCE LAYER</div><h2>Meet the intelligence<br/>that grows <em>with you.</em></h2><p>Phoenix is being built to understand your world, connect the details across your life, and help you move with intention.</p><button className="primary-action" onClick={() => setAssistantOpen(true)}>Enter your AI space <span>↗</span></button><div className="hero-footnote"><span>01</span> PERSONAL DIGITAL TWIN <b>·</b> OWNER-CONTROLLED</div></div>
                <div className="twin-visual" aria-label="Abstract visual representation of a personal digital twin">
                  <div className="visual-grid" /><div className="visual-ring ring-a" /><div className="visual-ring ring-b" /><div className="visual-ring ring-c" />
                  <div className="twin-aura" /><div className="twin-figure"><div className="figure-head" /><div className="figure-neck" /><div className="figure-body" /><div className="figure-core">✳</div></div>
                  <div className="visual-node node-a">MEMORY</div><div className="visual-node node-b">IDENTITY</div><div className="visual-node node-c">INTELLIGENCE</div>
                  <div className="visual-caption"><span>PHOENIX / TWIN CORE</span><strong>01.0</strong></div>
                </div>
              </section>

              <div className="section-top"><div><div className="overline">YOUR OPERATING SYSTEM</div><h2>Everything, connected.</h2></div><span>01 — 07 / DOMAINS</span></div>
              <div className="domain-grid">
                {modules.slice(1).map((item, index) => (
                  <button className="domain-card" key={item.id} data-domain={item.id} onClick={() => setActive(item.id)}>
                    <div className="domain-top"><span className="domain-icon">{item.icon}</span><span className="domain-index">0{index + 2}</span></div>
                    <strong>{item.label}</strong><p>{item.detail}</p><div className="domain-bottom"><span>{item.status}</span><b>↗</b></div>
                  </button>
                ))}
              </div>

              <div className="workspace-grid"><div className="workspace-main"><FocusList /></div><aside className="insight-card"><div className="overline">THE PHOENIX PRINCIPLE</div><div className="insight-mark">“</div><h3>A system that sees the whole picture helps you make better moves.</h3><p>Your information should work together — not live in disconnected apps.</p><span className="insight-line" /></aside></div>
              <footer className="page-footer"><span>PHOENIX OS <b>·</b> YOUR LIFE, CONNECTED</span><span>FOCUS LIST CLOUD SYNC ENABLED <i>·</i> OTHER MODULES IN DEVELOPMENT</span></footer>
            </>
          ) : (
            <section className="module-view" data-domain={active}><div className="module-breadcrumb">YOUR SPACE / {current.label.toUpperCase()}</div><div className="module-view-icon">{current.icon}</div><div className="overline">{current.status}</div><h1>{current.label}<em>, in focus.</em></h1><p>{current.detail}. This domain is part of the Phoenix OS architecture. Its workflows and secure data connections are being built in stages.</p><div className="module-view-panel"><span className="panel-orb">✳</span><div><strong>This domain is being prepared.</strong><p>Its tools will connect to your Personal AI while keeping your information under your control.</p></div></div><button className="back-home" onClick={() => setActive("overview")}>← Back to your overview</button></section>
          )}
        </div>
      </section>

      {assistantOpen && <div className="assistant-scrim" onClick={() => setAssistantOpen(false)}><section className="assistant-window" onClick={(event) => event.stopPropagation()} aria-label="Phoenix Personal AI">
        <div className="assistant-top"><div className="assistant-identity"><span className="assistant-orb">✳</span><div><strong>Phoenix <i>Personal AI</i></strong><small>YOUR PERSONAL INTELLIGENCE</small></div></div><button onClick={() => setAssistantOpen(false)} aria-label="Close Phoenix AI">×</button></div>
        <div className="assistant-content"><div className="assistant-presence"><div className="presence-ring"><span>✳</span></div><div className="presence-caption"><span>PERSONAL TWIN INTERFACE</span><b>FOUNDATION MODE</b></div></div><div className="overline">A NEW KIND OF PERSONAL AI</div><h2>Built to understand<br/><em>your whole world.</em></h2><p>Phoenix is designed to become your owner-controlled digital twin — learning from the information you choose to share, connecting your domains, and helping you take action.</p><div className="capability-list"><div><span>01</span><b>Personal memory</b><small>Knowledge that compounds</small></div><div><span>02</span><b>Connected intelligence</b><small>Context across your domains</small></div><div><span>03</span><b>Approved actions</b><small>Assistance with your permission</small></div></div><div className="connection-notice"><i /> AI SERVICE NOT CONNECTED YET. THIS PREVIEW DOES NOT SEND YOUR DATA.</div></div>
        <div className="assistant-bottom"><div className="disabled-compose">Your Personal AI connection is being prepared… <span>↑</span></div><small>OWNER-CONTROLLED MEMORY <b>·</b> PERMISSION-BASED ACTIONS</small></div>
      </section></div>}
    </main>
  );
}
