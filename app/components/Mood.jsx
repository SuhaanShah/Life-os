"use client";
import { useState } from "react";
import TypewriterText from "./TypewriterText";

const moodEmoji = (v) => {
  if (v <= 2) return "😞";
  if (v <= 4) return "😕";
  if (v <= 6) return "😐";
  if (v <= 8) return "🙂";
  return "😄";
};

const inputStyle = {
  width: "100%", padding: "14px", fontSize: "14px", resize: "none",
  background: "#0a0a0f", border: "0.5px solid #1e1e2e", borderRadius: "12px",
  color: "#f0eeff", outline: "none", fontFamily: "inherit",
};

export default function Mood() {
  const [mood, setMood] = useState(5);
  const [note, setNote] = useState("");
  const [advice, setAdvice] = useState("");
  const [adviceKey, setAdviceKey] = useState(0);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    setAdvice("");
    const res = await fetch("/api/mood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood, note }),
    });
    const data = await res.json();
    setAdvice(data.advice);
    setAdviceKey((k) => k + 1);
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

      <div style={{ padding: "24px", background: "#0a0a0f", borderRadius: "16px", border: "0.5px solid #1e1e2e" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <span style={{ fontSize: "14px", color: "#6b6b80" }}>How are you feeling right now?</span>
          <span style={{ fontSize: "32px" }}>{moodEmoji(mood)}</span>
        </div>
        <input
          type="range" min={1} max={10} value={mood} step={1}
          onChange={(e) => setMood(Number(e.target.value))}
          style={{ width: "100%", accentColor: "#6c63ff", marginBottom: "12px" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#3a3a4a" }}>
          <span>Terrible</span>
          <span style={{ color: "#6c63ff", fontWeight: 500 }}>{mood} / 10</span>
          <span>Amazing</span>
        </div>
      </div>

      <textarea
        rows={5}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="What's going on today? What's making you feel this way?"
        style={inputStyle}
      />

      <button
        onClick={analyze}
        disabled={loading}
        style={{
          width: "100%", padding: "14px", fontSize: "14px", fontWeight: 500,
          background: loading ? "#1e1e2e" : "#6c63ff",
          color: loading ? "#6b6b80" : "#fff",
          border: "none", borderRadius: "12px", cursor: "pointer", fontFamily: "inherit",
          transition: "all 0.2s",
        }}
      >
        {loading ? "Analyzing…" : "Get suggestions"}
      </button>

      {advice && (
        <div style={{
          padding: "20px", background: "#0a0a0f",
          borderLeft: "2px solid #6c63ff",
          borderRadius: "0 12px 12px 0",
          color: "#c4c4d4", fontSize: "14px",
          lineHeight: 1.75,
        }}>
          <TypewriterText key={adviceKey} text={advice} speed={14} />
        </div>
      )}
    </div>
  );
}