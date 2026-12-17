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
              <div className="life-heading"><div><div className="overline">{dateLabel.toUpperCase()} <span> / </span> YOUR PERSONAL INTELLIGENCE ENVIRONMENT</div><h1>{greeting}, <em>Phoenix.</em></h1><p>A living briefing of what is changing, what matters, and where your attention belongs.</p></div><div className="life-heading-mark"><span>YOUR LIFE</span><strong>01<span>/</span>07</strong><small>CONNECTED DOMAINS</small></div></div>

              <section className="daily-spark" aria-label="Daily Phoenix message">
                <div className="spark-emblem">✧</div><div className="spark-copy"><div className="spark-label"><span>THE PHOENIX SPARK</span><i>/</i><span>TODAY&apos;S PERSPECTIVE</span></div><h2>{spark.message}</h2><p>{spark.note}</p><span className="spark-category">{spark.type}</span></div><button type="button" className="spark-refresh" onClick={() => setSparkOffset((value) => value + 1)} aria-label="Show another Phoenix message" title="Another perspective">↻</button>
              </section>

              <div className="life-grid">
                <div className="life-main-column">
                  <section className="intelligence-hub">
                    <div className="hub-heading"><div><div className="overline">PHOENIX INTELLIGENCE <span>/</span> LIVE INTERACTION</div><h2>Think with Phoenix.</h2><p>Ask, reflect, plan or make sense of what&apos;s happening across your connected life.</p></div><span className="hub-state"><i /> FOUNDATION MODE</span></div>
                    <div className="hub-stage">
                      <div className="hub-orbit orbit-one" /><div className="hub-orbit orbit-two" /><div className="hub-orbit orbit-three" /><div className="hub-node node-top" /><div className="hub-node node-right" /><div className="hub-node node-left" /><div className="hub-core"><span>✳</span><b>PHOENIX</b></div>
                      <div className="hub-context"><span>CONTEXT AWARENESS</span><strong>Your connected life</strong><p>Context access will expand as you connect and authorise each domain.</p><div className="context-chips"><i>Life</i><i>Focus</i><i>Identity</i></div></div>
                    </div>
                    <div className="hub-prompts"><button type="button" onClick={() => setAssistantOpen(true)}>↗ <span>What deserves my attention today?</span></button><button type="button" onClick={() => setAssistantOpen(true)}>⌁ <span>Help me understand the bigger picture.</span></button></div>
                    <div className="hub-composer-wrap"><div className="composer-label">VOICE + TEXT <span>/</span> ONE SHARED CONVERSATION</div><div className="hub-composer"><span>AI connection is being prepared. Your data is not sent.</span><button type="button" disabled aria-label="Voice interaction not yet available">◖</button><button type="button" className="composer-send" disabled aria-label="Text interaction not yet available">↑</button></div><div className="composer-foot">VOICE AND TEXT WILL SHARE ONE CONVERSATION <i>·</i> AVAILABLE AFTER AI CONNECTION</div></div>
                  </section>

                  <section className="signals-section">
                    <div className="signals-heading"><div><div className="overline">PHOENIX INTELLIGENCE <span>/</span> CROSS-DOMAIN SIGNALS</div><h2>Patterns, momentum &amp; emerging themes</h2><p>Connections that individual modules cannot show on their own.</p></div><span>GROUNDED IN VERIFIED DATA</span></div>
                    <div className="signals-empty"><div className="signals-empty-mark">⌁</div><div><strong>Your wider picture is taking shape.</strong><p>Cross-domain patterns will appear when more of your Phoenix modules contain verified information. We won&apos;t invent progress, trends or insights to fill the space.</p></div><span>AWAITING CONNECTED DOMAINS</span></div>
                  </section>
                </div>

                <aside className="situational-column">
                  <div className="situational-heading"><div className="overline">SITUATIONAL AWARENESS</div><h2>What matters now</h2></div>
                  <section className="situational-card goals-card"><div className="situational-card-kicker">01 <span>/</span> TODAY&apos;S GOALS</div><h3>Your direction for today</h3>{focusState === "loading" ? <p className="situational-muted">Checking your saved focus list…</p> : focusState === "unavailable" ? <p className="situational-muted">Your focus list is temporarily unavailable. Open Life to check its connection.</p> : openTasks.length ? <><p className="goals-summary">{openTasks.length} open {openTasks.length === 1 ? "priority" : "priorities"} <span>·</span> {completedTasks} completed</p><ul className="brief-task-list">{openTasks.slice(0,3).map((task) => <li key={task.id}><i />{task.title}</li>)}</ul></> : <p className="situational-muted">Your focus list is clear. Add a priority in Life when something deserves your attention.</p>}<button className="text-link" onClick={() => setActive("life")}>VIEW LIFE WORKSPACE <span>↗</span></button></section>
                  <section className="situational-card attention-card"><div className="situational-card-kicker">02 <span>/</span> UPCOMING &amp; ATTENTION</div><h3>The next important moments</h3><div className="attention-row"><span className="attention-tag next">NEXT</span><p>Calendar and deadline connections are not configured yet.</p></div><div className="attention-row"><span className="attention-tag alert">ALERT</span><p>Verified exceptions will be surfaced here when available.</p></div><div className="attention-row"><span className="attention-tag waiting">WAITING</span><p>No unverified reminders or invented urgency.</p></div></section>
                  <section className="situational-card pulse-card"><div className="situational-card-kicker">03 <span>/</span> LIFE PULSE</div><h3>A wider perspective</h3><p className="pulse-intro">A high-level pulse across the domains you choose to connect.</p><div className="pulse-domains"><div><i className="pulse-life" /><span>LIFE</span><b>{focusState === "ready" ? "ACTIVE" : "CHECKING"}</b></div><div><i className="pulse-academics" /><span>LEARNING</span><b>NOT CONNECTED</b></div><div><i className="pulse-finance" /><span>FINANCE</span><b>NOT CONNECTED</b></div><div><i className="pulse-career" /><span>CAREER</span><b>NOT CONNECTED</b></div><div><i className="pulse-personal" /><span>PERSONAL</span><b>FOUNDATION</b></div></div><small>Only verified signals are shown. Domain availability is not a performance score.</small></section>
                  <div className="principle-note"><span>THE PHOENIX PRINCIPLE</span><p>See the whole picture. Give your attention to what matters. Keep ownership of every decision.</p></div>
                </aside>
              </div>
              <footer className="page-footer"><span>PHOENIX LIFE <b>·</b> AWARENESS, CONTEXT AND INTELLIGENCE</span><span>FOCUS LIST CLOUD SYNC <i>·</i> OTHER MODULES IN DEVELOPMENT</span></footer>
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
