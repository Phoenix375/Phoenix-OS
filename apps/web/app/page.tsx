"use client";

import { useState } from "react";
import FocusList from "./focus-list";

const modules = [
  { id: "overview", label: "Overview", icon: "◫", description: "Your whole life, in view." },
  { id: "academics", label: "Academics", icon: "▤", description: "Your academic command centre, powered by NEXORA." },
  { id: "finance", label: "Finance", icon: "◈", description: "Understand and organise your money." },
  { id: "career", label: "Career", icon: "↗", description: "Build momentum toward your next opportunity." },
  { id: "personal", label: "Personal", icon: "✳", description: "Goals, habits, and personal growth." },
  { id: "life", label: "Life", icon: "⌂", description: "Bring everyday plans into one place." },
  { id: "analytics", label: "Analytics", icon: "▥", description: "Find patterns across your progress." }
] as const;

type ModuleId = (typeof modules)[number]["id"];

export default function Home() {
  const [active, setActive] = useState<ModuleId>("overview");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const current = modules.find((item) => item.id === active) ?? modules[0];

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActive("overview")} aria-label="Phoenix OS home">
          <span className="brand-mark">P</span>
          <span><strong>PHOENIX</strong><small>PERSONAL OS</small></span>
        </a>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="navigation" aria-label="Main navigation">
          {modules.map((item) => (
            <button
              className={active === item.id ? "nav-item active" : "nav-item"}
              key={item.id}
              onClick={() => setActive(item.id)}
              type="button"
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
              {item.id === "academics" && <span className="nav-tag">NEXORA</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="connection"><span className="status-dot" /> Platform foundation</div>
          <div className="profile">
            <div className="avatar">P</div>
            <div><strong>Your workspace</strong><small>Personal account</small></div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">PHOENIX OS <span>/</span> {current.label.toUpperCase()}</div>
          <div className="top-actions">
            <span className="environment"><i /> DEVELOPMENT</span>
            <button className="ai-trigger" onClick={() => setAssistantOpen(true)} type="button">
              <span className="sparkle">✳</span> Ask Phoenix AI <kbd>⌘ K</kbd>
            </button>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">YOUR LIFE, CONNECTED</p>
              <h1>{active === "overview" ? "A clearer view of everything." : current.label}</h1>
              <p className="subheading">{active === "overview" ? "One workspace for the things that move your life forward." : current.description}</p>
            </div>
            <div className="date-chip">YOUR WORKSPACE <span>FOUNDATION PREVIEW</span></div>
          </div>

          {active === "overview" ? (
            <>
              <div className="hero-card">
                <div className="hero-copy">
                  <span className="hero-kicker">THE BIG PICTURE</span>
                  <h2>Make room for<br /><em>what matters.</em></h2>
                  <p>Phoenix brings your academics, finances, career, and everyday life into one thoughtful system.</p>
                  <button className="hero-button" onClick={() => setAssistantOpen(true)} type="button">Meet Phoenix AI <span>↗</span></button>
                </div>
                <div className="orbit-art" aria-hidden="true">
                  <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
                  <div className="orbit-core">P<span>✳</span></div>
                  <i className="orbit-node node-one" /><i className="orbit-node node-two" /><i className="orbit-node node-three" />
                </div>
                <div className="hero-index">01 — 07</div>
              </div>

              <FocusList />

              <div className="section-heading"><div><p className="eyebrow">YOUR SYSTEM</p><h2>Seven parts. One direction.</h2></div><span>MODULES</span></div>
              <div className="module-grid">
                {modules.slice(1).map((item, index) => (
                  <button className="module-card" key={item.id} onClick={() => setActive(item.id)} type="button">
                    <div className="module-card-top"><span className="module-symbol">{item.icon}</span><span className="module-number">0{index + 2}</span></div>
                    <strong>{item.label}</strong><p>{item.description}</p><span className="card-arrow">↗</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="module-placeholder">
              <span className="placeholder-icon">{current.icon}</span>
              <p className="eyebrow">MODULE FOUNDATION</p>
              <h2>{current.label} is ready for its build phase.</h2>
              <p>{active === "academics" ? "NEXORA remains the source of truth for courses, materials, assessments, and academic progress. The live connection is pending identity and API verification." : "This module has a defined place in Phoenix OS. Its data model, workflows, and permissions will be implemented in a dedicated phase."}</p>
              {active === "academics" && <span className="pending-label"><i /> NEXORA INTEGRATION PENDING</span>}
            </div>
          )}

          <footer className="footer"><span>PHOENIX OS <b>·</b> BUILT FOR A LIFE IN MOTION</span><span>FOUNDATION PREVIEW · NOT YET CONNECTED TO LIVE DATA</span></footer>
        </div>
      </section>

      {assistantOpen && (
        <div className="assistant-backdrop" onClick={() => setAssistantOpen(false)}>
          <section className="assistant-panel" onClick={(event) => event.stopPropagation()} aria-label="Phoenix AI workspace">
            <div className="assistant-header"><div className="assistant-title"><span className="assistant-mark">✳</span><div><strong>Phoenix AI</strong><small>YOUR CROSS-MODULE ASSISTANT</small></div></div><button className="close-button" onClick={() => setAssistantOpen(false)} type="button" aria-label="Close assistant">×</button></div>
            <div className="assistant-body"><p className="eyebrow">A NEW PERSPECTIVE</p><h2>Let&apos;s bring it<br /><em>all together.</em></h2><p>Phoenix AI will help you understand your information across modules, find patterns, and take action with your permission.</p><div className="assistant-note"><span>✳</span><div><strong>Workspace foundation</strong><p>AI connections and personal data access are not enabled yet. No messages are sent to an AI service in this preview.</p></div></div></div>
            <div className="assistant-compose"><div className="compose-placeholder">Phoenix AI is not connected yet…</div><button type="button" disabled aria-label="Send message">↑</button><small>AI CONNECTIVITY PENDING · YOUR DATA STAYS UNTOUCHED</small></div>
          </section>
        </div>
      )}
    </main>
  );
}
