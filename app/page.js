"use client";
import { useState } from "react";
import Chat from "./components/Chat";
import Journal from "./components/Journal";
import Goals from "./components/Goals";
import Mood from "./components/Mood";

const tabs = [
  { id: "Chat", icon: "💬", label: "Chat" },
  { id: "Journal", icon: "📓", label: "Journal" },
  { id: "Goals", icon: "🎯", label: "Goals" },
  { id: "Mood", icon: "😊", label: "Mood" },
];

const heroContent = {
  Chat: {
    tag: "Life Coach",
    title: "Talk to your personal coach",
    desc: "Ask anything about your habits, decisions, motivation, or daily life. Get clear, honest advice instantly.",
  },
  Journal: {
    tag: "Daily Journal",
    title: "Write. Reflect. Grow.",
    desc: "Write freely about your day, thoughts, or feelings. Get an empathetic reflection and 2–3 actionable insights.",
  },
  Goals: {
    tag: "Goal Tracker",
    title: "Turn goals into action",
    desc: "List your goals and get a smart breakdown with SMART steps and motivation tips for each one.",
  },
  Mood: {
    tag: "Mood Tracker",
    title: "Track how you feel",
    desc: "Rate how you're feeling and get personalized habit suggestions to improve your day right now.",
  },
};

const stats = [
  { val: "4", label: "Modules" },
  { val: "∞", label: "Conversations" },
  { val: "Free", label: "Forever" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Chat");
  const hero = heroContent[activeTab];

  return (
    <main style={{ background: "#0a0a0f", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Top Nav Bar */}
      <nav className="life-nav">
        <span className="life-nav-logo">LIFE OS</span>

        <div className="tab-bar">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className="tab-btn"
              style={{
                fontWeight: activeTab === t.id ? 500 : 400,
                background: activeTab === t.id ? "#6c63ff" : "transparent",
                color: activeTab === t.id ? "#fff" : "#6b6b80",
              }}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        <span className="life-nav-built">Built by you</span>
      </nav>

      {/* Body */}
      <div className="life-body">

        {/* Left — Hero text */}
        <div className="life-hero">
          <p className="hero-tag">{hero.tag}</p>
          <h1 className="hero-title">{hero.title}</h1>
          <p className="hero-desc">{hero.desc}</p>

          <div className="hero-stats">
            {stats.map((s) => (
              <div key={s.label} className="stat-item">
                <span className="stat-val">{s.val}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Main card */}
        <div className="life-card">
          {activeTab === "Chat"    && <Chat />}
          {activeTab === "Journal" && <Journal />}
          {activeTab === "Goals"   && <Goals />}
          {activeTab === "Mood"    && <Mood />}
        </div>

      </div>
    </main>
  );
}