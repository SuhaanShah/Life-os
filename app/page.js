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

export default function Home() {
  const [activeTab, setActiveTab] = useState("Chat");

  return (
    <main style={{ background: "#0a0a0f", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Top Nav Bar */}
      <nav style={{ borderBottom: "0.5px solid #1e1e2e", padding: "18px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: "#6c63ff", fontWeight: 600, fontSize: "15px", letterSpacing: "0.1em" }}>LIFE OS</span>
        <div style={{ display: "flex", gap: "6px", background: "#12121a", borderRadius: "999px", padding: "5px", border: "0.5px solid #1e1e2e" }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{
                padding: "8px 22px", borderRadius: "999px", fontSize: "13px",
                fontWeight: activeTab === t.id ? 500 : 400,
                background: activeTab === t.id ? "#6c63ff" : "transparent",
                color: activeTab === t.id ? "#fff" : "#6b6b80",
                border: "none", cursor: "pointer", transition: "all 0.2s"
              }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
        <span style={{ color: "#2e2e3a", fontSize: "13px" }}>Built by you</span>
      </nav>

      {/* Body */}
      <div style={{ flex: 1, display: "flex", gap: "0", maxWidth: "1400px", width: "100%", margin: "0 auto", padding: "48px 48px" }}>

        {/* Left — Hero text */}
        <div style={{ flex: "0 0 340px", paddingRight: "60px", paddingTop: "20px" }}>
          <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em", color: "#6c63ff", textTransform: "uppercase", marginBottom: "16px" }}>
            {activeTab === "Chat" ? "Life Coach" : activeTab === "Journal" ? "Daily Journal" : activeTab === "Goals" ? "Goal Tracker" : "Mood Tracker"}
          </p>
          <h1 style={{ fontSize: "36px", fontWeight: 600, color: "#f0eeff", lineHeight: 1.25, marginBottom: "16px" }}>
            {activeTab === "Chat" && "Talk to your personal coach"}
            {activeTab === "Journal" && "Write. Reflect. Grow."}
            {activeTab === "Goals" && "Turn goals into action"}
            {activeTab === "Mood" && "Track how you feel"}
          </h1>
          <p style={{ fontSize: "14px", color: "#6b6b80", lineHeight: 1.7, marginBottom: "40px" }}>
            {activeTab === "Chat" && "Ask anything about your habits, decisions, motivation, or daily life. Get clear, honest advice instantly."}
            {activeTab === "Journal" && "Write freely about your day, thoughts, or feelings. Get an empathetic reflection and 2-3 actionable insights."}
            {activeTab === "Goals" && "List your goals and get a smart breakdown with SMART steps and motivation tips for each one."}
            {activeTab === "Mood" && "Rate how you're feeling and get personalized habit suggestions to improve your day right now."}
          </p>

          {/* Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              { val: "4", label: "Modules" },
              { val: "∞", label: "Conversations" },
              { val: "Free", label: "Forever" },
            ].map((s) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <span style={{ fontSize: "22px", fontWeight: 600, color: "#6c63ff", minWidth: "48px" }}>{s.val}</span>
                <span style={{ fontSize: "13px", color: "#3a3a4a" }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Main card */}
        <div style={{ flex: 1, background: "#12121a", borderRadius: "20px", padding: "36px", border: "0.5px solid #1e1e2e", minHeight: "520px" }}>
          {activeTab === "Chat" && <Chat />}
          {activeTab === "Journal" && <Journal />}
          {activeTab === "Goals" && <Goals />}
          {activeTab === "Mood" && <Mood />}
        </div>

      </div>
    </main>
  );
}