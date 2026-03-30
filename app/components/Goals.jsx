"use client";
import { useState } from "react";
import TypewriterText from "./TypewriterText";

const inputStyle = {
  width: "100%", padding: "14px", fontSize: "14px", resize: "none",
  background: "#0a0a0f", border: "0.5px solid #1e1e2e", borderRadius: "12px",
  color: "#f0eeff", outline: "none", fontFamily: "inherit",
};

export default function Goals() {
  const [goals, setGoals] = useState("");
  const [insights, setInsights] = useState("");
  const [insightsKey, setInsightsKey] = useState(0);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!goals.trim()) return;
    setLoading(true);
    setInsights("");
    const res = await fetch("/api/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goals }),
    });
    const data = await res.json();
    setInsights(data.insights);
    setInsightsKey((k) => k + 1);
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <textarea
        rows={8}
        value={goals}
        onChange={(e) => setGoals(e.target.value)}
        placeholder="e.g. Learn guitar, lose 5kg, read 10 books, get a promotion..."
        style={inputStyle}
      />
      <button
        onClick={analyze}
        disabled={loading || !goals.trim()}
        style={{
          width: "100%", padding: "14px", fontSize: "14px", fontWeight: 500,
          background: loading ? "#1e1e2e" : "#6c63ff",
          color: loading ? "#6b6b80" : "#fff",
          border: "none", borderRadius: "12px", cursor: "pointer", fontFamily: "inherit",
          transition: "all 0.2s",
        }}
      >
        {loading ? "Analyzing…" : "Break down my goals"}
      </button>

      {insights && (
        <div style={{
          padding: "20px", background: "#0a0a0f",
          borderLeft: "2px solid #6c63ff",
          borderRadius: "0 12px 12px 0",
          color: "#c4c4d4", fontSize: "14px",
          lineHeight: 1.75,
        }}>
          <TypewriterText key={insightsKey} text={insights} speed={14} />
        </div>
      )}
    </div>
  );
}