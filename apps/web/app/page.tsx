"use client";

import { useEffect, useState } from "react";
import FocusList from "./focus-list";
import { loadFocusTasks, type FocusTaskRecord } from "./actions/focus";

const modules = [
  { id: "overview", label: "Overview", icon: "⌂", detail: "Your life, in one view", status: "LIFE" },
  { id: "academics", label: "Academics", icon: "◇", detail: "Learning and NEXORA", status: "INTEGRATION PENDING" },
  { id: "finance", label: "Finance", icon: "◈", detail: "Money and decisions", status: "NOT CONNECTED" },
  { id: "career", label: "Career", icon: "⌁", detail: "Work and opportunities", status: "NOT CONNECTED" },
  { id: "personal", label: "Personal", icon: "♡", detail: "Identity and reflection", status: "FOUNDATION" },
  { id: "life", label: "Life", icon: "◎", detail: "Goals and everyday life", status: "FOCUS LIST ACTIVE" },
  { id: "analytics", label: "Analytics", icon: "▥", detail: "Patterns and progress", status: "AWAITING DATA" },
] as const;

type ModuleId = (typeof modules)[number]["id"];
type ThemePreference = "system" | "light" | "dark";

const sparks = [
  { type: "PERSPECTIVE", message: "The most interesting discoveries begin with better questions.", note: "Stay curious. Let a better question change the direction of your day." },
  { type: "COURAGE", message: "You do not need the whole map to take the next meaningful step.", note: "Clarity often follows movement, not the other way around." },
  { type: "DISCOVERY", message: "Small observations can reveal patterns that big plans overlook.", note: "Pay attention to what keeps returning to your attention." },
  { type: "REFLECTION", message: "A thoughtful pause is also a form of progress.", note: "Make room to notice what is working — and what needs to change." },
  { type: "MOMENTUM", message: "Consistency is built by returning, not by never wandering.", note: "Begin again without turning yesterday into a verdict." },
  { type: "INTENTION", message: "Give your attention to what deserves to shape your future.", note: "A deliberate choice can make an ordinary day meaningful." },
  { type: "CREATIVITY", message: "Make space for ideas that do not fit your first plan.", note: "Curiosity is a useful companion to discipline." },
  { type: "PATIENCE", message: "Some important things are growing before they become visible.", note: "Keep tending the work while the results take shape." },
  { type: "FOCUS", message: "A clear next step is more useful than a perfect distant plan.", note: "Choose one thing you can move forward today." },
  { type: "RESILIENCE", message: "A difficult chapter is information, not your identity.", note: "Learn what it can teach you, then keep writing." },
  { type: "LEARNING", message: "Understanding deepens when you become willing to ask why again.", note: "Do not settle for remembering when you can understand." },
  { type: "BALANCE", message: "A full life is not measured by how crowded your day becomes.", note: "Protect room for the things that restore your perspective." },
  { type: "AMBITION", message: "Build something your future self will be grateful to inherit.", note: "Let today's choices make tomorrow a little more possible." },
  { type: "GRATITUDE", message: "Notice what is already moving in the right direction.", note: "Progress deserves attention before it becomes a milestone." },
];

function applyTheme(preference: ThemePreference) {
  const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  document.documentElement.dataset.theme = preference === "system" ? (systemDark ? "dark" : "light") : preference;
  document.documentElement.dataset.themePreference = preference;
}

function dayIndex(date: Date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / 86400000);
}

export default function Home() {
  const [active, setActive] = useState<ModuleId>("overview");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [themePreference, setThemePreference] = useState<ThemePreference>("system");
  const [sparkOffset, setSparkOffset] = useState(0);
  const [focusTasks, setFocusTasks] = useState<FocusTaskRecord[]>([]);
  const [focusState, setFocusState] = useState<"loading" | "ready" | "unavailable">("loading");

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

  useEffect(() => {
    let activeRequest = true;
    loadFocusTasks().then((result) => {
      if (!activeRequest) return;
      if (result.error) {
        setFocusState("unavailable");
        return;
      }
      setFocusTasks(result.tasks);
      setFocusState("ready");
    }).catch(() => {
      if (activeRequest) setFocusState("unavailable");
    });
    return () => { activeRequest = false; };
  }, []);

  useEffect(() => {\n    if (!assistantOpen && !mobileNavOpen) return;\n    function handleEscape(event: KeyboardEvent) {\n      if (event.key === "Escape") {\n        setAssistantOpen(false);\n        setMobileNavOpen(false);\n      }\n    }\n    window.addEventListener("keydown", handleEscape);\n    return () => window.removeEventListener("keydown", handleEscape);\n  }, [assistantOpen, mobileNavOpen]);\n\n  function cycleTheme() {
    const next: ThemePreference = themePreference === "system" ? "light" : themePreference === "light" ? "dark" : "system";
    window.localStorage.setItem("phoenix-theme", next);
    setThemePreference(next);
    applyTheme(next);
  }

  const today = new Date();
  const hour = today.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const dateLabel = new Intl.DateTimeFormat("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(today);
  const current = modules.find((item) => item.id === active) ?? modules[0];
  const spark = sparks[(dayIndex(today) + sparkOffset) % sparks.length];
  const openTasks = focusTasks.filter((task) => !task.done);
  const completedTasks = focusTasks.filter((task) => task.done).length;

  return (
    <main className="phoenix-shell phoenix-experience">
      <aside className={mobileNavOpen ? "sidebar sidebar-open" : "sidebar"}>
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setActive("overview"); setMobileNavOpen(false); }}>
          <span className="brand-symbol"><span>✳</span></span>
          <span className="brand-copy"><strong>PHOENIX</strong><small>PERSONAL OPERATING SYSTEM</small></span>
        </a>
        <div className="side-label">YOUR LIFE</div>
        <nav id="phoenix-primary-navigation" className="side-nav" aria-label="Main navigation">
          {modules.map((item) => (
            <button key={item.id} type="button" className={active === item.id ? "side-link selected" : "side-link"} data-domain={item.id} aria-current={active === item.id ? "page" : undefined} title={item.label} onClick={() => { setActive(item.id); setMobileNavOpen(false); }}>
              <span className="side-icon" aria-hidden="true">{item.icon}</span><span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <button type="button" className="side-ai" onClick={() => setAssistantOpen(true)}>
          <span className="side-ai-orb">✳</span><span><strong>Phoenix Command</strong><small>Personal intelligence</small></span><span className="side-ai-arrow">↗</span>
        </button>
        <div className="sidebar-profile"><div className="profile-avatar">P</div><div><strong>Developer preview</strong><small>Authentication paused</small></div></div>
        <div className="sidebar-foot">OWNER CONTROLLED <span>·</span> PHOENIX OS</div>
      </aside>

      <section className="main-shell">
        <header className="topbar phoenix-topbar">
          <div className="topbar-left"><button className="mobile-menu" onClick={() => setMobileNavOpen(!mobileNavOpen)} aria-label="Toggle navigation" aria-expanded={mobileNavOpen} aria-controls="phoenix-primary-navigation">☰</button><span className="top-context">PHOENIX <i>/</i> {current.label.toUpperCase()}</span></div>
          <div className="topbar-right"><span className="system-status"><i /> DEVELOPER PREVIEW · AUTH PAUSED</span><span className="top-date">{dateLabel}</span><button type="button" className="theme-toggle" onClick={cycleTheme} aria-label={`Appearance is ${themePreference}. Switch appearance.`} title="Cycle appearance: System, Light, Dark"><span aria-hidden="true">{themePreference === "dark" ? "☾" : themePreference === "light" ? "☀" : "◐"}</span><span className="theme-toggle-label">{themePreference === "system" ? "System" : themePreference === "light" ? "Light" : "Dark"}</span><span className="theme-toggle-caret" aria-hidden="true">⌄</span></button><button className="top-ai" onClick={() => setAssistantOpen(true)}><span>✳</span> Phoenix Command</button></div>
        </header>

        <div className="page-content phoenix-content">
          {active === "overview" ? (
            <>
              <section className="command-hero">
                <div className="command-hero-copy">
                  <div className="command-kicker"><span className="command-live-dot" /> PERSONAL CONTROL PLANE <i>/</i> SYSTEM OVERVIEW</div>
                  <h1>{greeting}, <em>Phoenix.</em></h1>
                  <p>One control surface for your goals, resources, knowledge and decisions. See the system state, understand the dependencies, then decide what moves next.</p>
                  <div className="command-hero-meta"><span><b>LOCAL TIME</b>{today.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span><span><b>OPERATING MODE</b>OWNER PREVIEW</span><span><b>DATE INDEX</b>{dateLabel}</span></div>
                </div>
                <div className="command-hero-mark"><div className="command-mark-orbit orbit-a" /><div className="command-mark-orbit orbit-b" /><div className="command-mark-core">✳</div><span>PHOENIX<br/>PERSONAL OS</span><small>CONTROL PLANE / 01</small></div>
              </section>

              <section className="system-metrics" aria-label="System summary">
                <article className="system-metric"><span>ARCHITECTURE</span><strong>07 <i>domains</i></strong><small>One shared personal workspace</small><div className="metric-track"><i style={{width:"100%"}} /></div></article>
                <article className="system-metric"><span>INTEGRATIONS</span><strong>00 <i>verified</i></strong><small>External data sources not yet validated</small><div className="metric-track"><i style={{width:"0%"}} /></div></article>
                <article className="system-metric"><span>AI RUNTIME</span><strong>OFFLINE</strong><small>Provider and permission layer pending</small><div className="metric-state"><i /> NOT CONNECTED</div></article>
                <article className="system-metric"><span>FOCUS QUEUE</span><strong>{focusState === "ready" ? String(openTasks.length).padStart(2,"0") : "—"} <i>open</i></strong><small>{focusState === "ready" ? `${completedTasks} completed in your current list` : "Awaiting authenticated workspace data"}</small><div className="metric-state"><i /> {focusState === "ready" ? "SESSION DATA AVAILABLE" : "NOT VERIFIED"}</div></article>
              </section>

              <div className="control-grid">
                <div className="control-main">
                  <section className="control-panel domain-panel">
                    <div className="control-panel-head"><div><div className="control-eyebrow">01 / DOMAIN TOPOLOGY</div><h2>Your seven operating domains</h2><p>Each domain owns its workflows and records. Shared intelligence works across approved interfaces—not by duplicating private module data.</p></div><span className="control-code">SYS.DOMAIN.MAP</span></div>
                    <div className="domain-matrix">
                      {[
                        {id:"academics",code:"ACD",layer:"KNOWLEDGE SYSTEM",state:"INTEGRATION PENDING",tone:"violet",role:"Courses, learning plans, assessments and academic progress.",dependency:"NEXORA · ACADEMIC SOURCE OF TRUTH"},
                        {id:"finance",code:"FIN",layer:"RESOURCE SYSTEM",state:"NOT CONNECTED",tone:"green",role:"Cash flow, budgets, obligations, assets and financial decisions.",dependency:"OWNER-VERIFIED ACCOUNTS"},
                        {id:"career",code:"CAR",layer:"OPPORTUNITY SYSTEM",state:"NOT CONNECTED",tone:"blue",role:"Skills, work, applications, projects and career direction.",dependency:"PROFILE · SKILLS · OPPORTUNITIES"},
                        {id:"personal",code:"PER",layer:"IDENTITY SYSTEM",state:"FOUNDATION",tone:"rose",role:"Personal knowledge, reflection, preferences and long-term growth.",dependency:"OWNER-CONTROLLED MEMORY"},
                        {id:"life",code:"LIF",layer:"EXECUTION SYSTEM",state:focusState === "ready" ? "WORKSPACE AVAILABLE" : "SESSION NOT VERIFIED",tone:"teal",role:"Goals, priorities, habits, routines and everyday commitments.",dependency:"FOCUS LIST · PERSISTENCE TEST PENDING"},
                        {id:"analytics",code:"ANL",layer:"INTELLIGENCE SYSTEM",state:"AWAITING DATA",tone:"amber",role:"Cross-domain patterns, trends, progress and decision signals.",dependency:"AUTHORISED DOMAIN EVENTS"},
                        {id:"overview",code:"OVR",layer:"CONTROL PLANE",state:"ACTIVE VIEW",tone:"slate",role:"System-wide briefing, context, prioritisation and navigation.",dependency:"READ-ONLY AGGREGATION"}
                      ].map((domain) => (
                        <button type="button" className={`domain-row domain-${domain.tone}`} key={domain.id} onClick={() => setActive(domain.id as ModuleId)} aria-label={`Open ${domain.id} workspace`}>
                          <span className="domain-code">{domain.code}</span>
                          <span className="domain-description"><b>{modules.find((m) => m.id === domain.id)?.label}</b><small>{domain.layer}</small><span>{domain.role}</span><i>{domain.dependency}</i></span>
                          <span className="domain-status"><i />{domain.state}</span>
                          <span className="domain-open">↗</span>
                        </button>
                      ))}
                    </div>
                    <div className="panel-footnote"><span>OWNERSHIP MODEL</span> MODULE-OWNED DATA <b>→</b> PERMISSION-SCOPED SERVICES <b>→</b> PHOENIX INTELLIGENCE</div>
                  </section>

                  <section className="control-panel architecture-panel">
                    <div className="control-panel-head"><div><div className="control-eyebrow">02 / SYSTEM ARCHITECTURE</div><h2>How Phoenix operates</h2><p>A modular monolith with explicit boundaries, shared platform services and controlled cross-domain access.</p></div><span className="control-code">SYS.RUNTIME.FLOW</span></div>
                    <div className="architecture-flow">
                      <div className="architecture-node"><span>01</span><b>EXPERIENCE LAYER</b><small>Web · responsive UI · voice/text surface</small></div><div className="architecture-arrow">↓</div>
                      <div className="architecture-node architecture-shared"><span>02</span><b>SHARED PLATFORM</b><small>Identity · consent · permissions · event contracts</small></div><div className="architecture-arrow">↓</div>
                      <div className="architecture-split"><div className="architecture-node"><span>03A</span><b>DOMAIN SERVICES</b><small>Academics · Finance · Career · Personal · Life</small></div><div className="architecture-node"><span>03B</span><b>INTELLIGENCE SERVICES</b><small>Context retrieval · analytics · AI orchestration</small></div></div><div className="architecture-arrow">↓</div>
                      <div className="architecture-node architecture-data"><span>04</span><b>DATA &amp; INTEGRATION PLANE</b><small>Supabase · NEXORA contract · external connectors · audit trail</small></div>
                    </div>
                    <div className="architecture-guardrails"><div><b>DATA OWNERSHIP</b><span>Source systems retain authority over their records.</span></div><div><b>AI PERMISSIONS</b><span>Context access is scoped; consequential actions require approval.</span></div><div><b>ANALYTICS</b><span>Derived views never become a competing source of truth.</span></div></div>
                  </section>

                  <section className="control-panel focus-command-panel">
                    <div className="control-panel-head"><div><div className="control-eyebrow">03 / EXECUTION QUEUE</div><h2>Attention and commitments</h2><p>Your actionable priorities—not a fabricated activity feed.</p></div><button type="button" className="panel-action" onClick={() => setActive("life")}>OPEN LIFE ↗</button></div>
                    {focusState === "loading" ? <div className="queue-empty">Loading authenticated focus data…</div> : focusState === "unavailable" ? <div className="queue-empty"><b>DATA ACCESS UNVERIFIED</b><span>Focus items are hidden until the private workspace can confirm the current session.</span></div> : openTasks.length ? <div className="queue-list">{openTasks.slice(0,5).map((task,index) => <div className="queue-item" key={task.id}><span>{String(index+1).padStart(2,"0")}</span><b>{task.title}</b><small>OWNER PRIORITY</small><i>OPEN</i></div>)}</div> : <div className="queue-empty"><b>NO OPEN COMMITMENTS IN THE CURRENT LIST</b><span>Add priorities in Life to populate the execution queue.</span></div>}
                  </section>
                </div>

                <aside className="control-aside">
                  <section className="control-panel telemetry-panel"><div className="control-eyebrow">04 / RUNTIME TELEMETRY</div><h2>System status</h2><p>Environment and service readiness. Statuses below describe the current build, not assumed production capabilities.</p><div className="telemetry-list">
                    <div><span>APPLICATION</span><b className="status-ok">● PREVIEW BUILD</b></div><div><span>AUTHENTICATION</span><b className="status-paused">● PAUSED FOR OWNER PREVIEW</b></div><div><span>DATABASE INTROSPECTION</span><b className="status-unknown">● NOT VERIFIED</b></div><div><span>AI PROVIDER</span><b className="status-off">● NOT CONNECTED</b></div><div><span>VOICE RUNTIME</span><b className="status-off">● NOT CONNECTED</b></div><div><span>EXTERNAL CONNECTORS</span><b className="status-off">● NOT VERIFIED</b></div><div><span>PRODUCTION RELEASE</span><b className="status-paused">● NOT AUTHORISED</b></div>
                  </div><div className="telemetry-footer"><span>ENVIRONMENT</span><b>VERCEL PREVIEW / FEATURE BRANCH</b></div></section>

                  <section className="control-panel provenance-panel"><div className="control-eyebrow">05 / DATA GOVERNANCE</div><h2>Trust and provenance</h2><p>Every future insight must be traceable to a source, a permission and a timestamp.</p><div className="provenance-stack"><div><span className="provenance-index">A</span><span><b>Source attribution</b><small>Identify the originating module or connector.</small></span></div><div><span className="provenance-index">B</span><span><b>Consent boundary</b><small>Respect the owner's access and sharing choices.</small></span></div><div><span className="provenance-index">C</span><span><b>Freshness metadata</b><small>Show when records were last synchronised.</small></span></div><div><span className="provenance-index">D</span><span><b>Auditability</b><small>Record sensitive reads and approved actions.</small></span></div></div><div className="provenance-note">NO SYNTHETIC METRICS <i>·</i> NO SILENT DATA SHARING</div></section>

                  <section className="control-panel command-panel"><div className="control-eyebrow">06 / PHOENIX COMMAND</div><h2>Intelligence layer</h2><div className="command-runtime"><div className="runtime-orb">✳</div><div><b>FOUNDATION ONLY</b><small>Model provider not configured</small></div></div><p>Future capabilities will include retrieval across approved domains, personal memory, planning, tool orchestration and human-approved execution.</p><button type="button" className="panel-action panel-action-wide" onClick={() => setAssistantOpen(true)}>INSPECT PHOENIX COMMAND ↗</button></section>

                  <section className="control-panel principle-panel"><div className="control-eyebrow">SYSTEM INVARIANT</div><blockquote>Intelligence may recommend. The owner remains in control.</blockquote><span>PHOENIX OS / GOVERNANCE RULE 001</span></section>
                </aside>
              </div>
              <footer className="page-footer"><span>PHOENIX OS <b>·</b> PERSONAL CONTROL PLANE</span><span>SEVEN DOMAINS <i>·</i> MODULAR ARCHITECTURE <i>·</i> OWNER CONTROLLED</span></footer>
            </>
          ) : active === "life" ? (
            <section className="module-workspace"><div className="module-breadcrumb">PHOENIX LIFE / YOUR LIFE</div><div className="overline">GOALS <span>/</span> HABITS <span>/</span> ROUTINES</div><h1>Your life, <em>in motion.</em></h1><p className="module-intro">A practical space for the commitments and priorities that shape your days.</p><FocusList /></section>
          ) : (
            <section className="module-workspace module-view" data-domain={active}><div className="module-breadcrumb">PHOENIX LIFE / {current.label.toUpperCase()}</div><div className="module-view-icon">{current.icon}</div><div className="overline">{current.status}</div><h1>{current.label}<em>, in focus.</em></h1><p className="module-intro">{current.detail}. This domain is part of the Phoenix OS architecture. Its workflows and secure data connections are being built in stages.</p><div className="module-view-panel"><span className="panel-orb">✳</span><div><strong>This domain is being prepared.</strong><p>Its tools will connect to Phoenix Intelligence while keeping your information under your control.</p></div></div><button className="back-home" onClick={() => setActive("overview")}>← Back to your overview</button></section>
          )}
        </div>
      </section>

      {assistantOpen && <div className="assistant-scrim" onClick={() => setAssistantOpen(false)}><section className="assistant-window" role="dialog" aria-modal="true" aria-labelledby="phoenix-assistant-title" onClick={(event) => event.stopPropagation()}>
        <div className="assistant-top"><div className="assistant-identity"><span className="assistant-orb">✳</span><div><strong id="phoenix-assistant-title">Phoenix <i>Personal AI</i></strong><small>YOUR PERSONAL INTELLIGENCE</small></div></div><button onClick={() => setAssistantOpen(false)} aria-label="Close Phoenix AI">×</button></div>
        <div className="assistant-content"><div className="assistant-presence"><div className="presence-ring"><span>✳</span></div><div className="presence-caption"><span>PERSONAL TWIN INTERFACE</span><b>FOUNDATION MODE</b></div></div><div className="overline">A NEW KIND OF PERSONAL AI</div><h2>Built to understand<br/><em>your whole world.</em></h2><p>Phoenix is designed to become your owner-controlled digital twin — learning from the information you choose to share, connecting your domains, and helping you take action.</p><div className="capability-list"><div><span>01</span><b>Personal memory</b><small>Knowledge that compounds</small></div><div><span>02</span><b>Connected intelligence</b><small>Context across your domains</small></div><div><span>03</span><b>Approved actions</b><small>Assistance with your permission</small></div></div><div className="connection-notice"><i /> AI SERVICE NOT CONNECTED YET. THIS PREVIEW DOES NOT SEND YOUR DATA.</div></div>
        <div className="assistant-bottom"><div className="disabled-compose">Your Personal AI connection is being prepared… <span>↑</span></div><small>OWNER-CONTROLLED MEMORY <b>·</b> PERMISSION-BASED ACTIONS</small></div>
      </section></div>}
    </main>
  );
}
