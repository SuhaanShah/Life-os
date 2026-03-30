"use client";
import { useState } from "react";
import TypewriterText from "./TypewriterText";

const inputStyle = {
  width: "100%", padding: "14px", fontSize: "14px", resize: "none",
  background: "#0a0a0f", border: "0.5px solid #1e1e2e", borderRadius: "12px",
  color: "#f0eeff", outline: "none", fontFamily: "inherit",
};

export default function Journal() {
  const [entry, setEntry] = useState("");
  const [reflection, setReflection] = useState("");
  const [reflectionKey, setReflectionKey] = useState(0);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!entry.trim()) return;
    setLoading(true);
    setReflection("");
    const res = await fetch("/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entry }),
    });
    const data = await res.json();
    setReflection(data.reflection);
    setReflectionKey((k) => k + 1); // force re-mount typewriter
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <textarea
        rows={9}
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
        placeholder="Write about your day, thoughts, or anything on your mind..."
        style={inputStyle}
      />
      <button
        onClick={analyze}
        disabled={loading || !entry.trim()}
        style={{
          width: "100%", padding: "14px", fontSize: "14px", fontWeight: 500,
          background: loading ? "#1e1e2e" : "#6c63ff",
          color: loading ? "#6b6b80" : "#fff",
          border: "none", borderRadius: "12px", cursor: "pointer", fontFamily: "inherit",
          transition: "all 0.2s",
        }}
      >
        {loading ? "Reflecting…" : "Get reflection"}
      </button>

      {reflection && (
        <div style={{
          padding: "20px", background: "#0a0a0f",
          borderLeft: "2px solid #6c63ff",
          borderRadius: "0 12px 12px 0",
          color: "#c4c4d4", fontSize: "14px",
          lineHeight: 1.75,
        }}>
          <TypewriterText key={reflectionKey} text={reflection} speed={14} />
        </div>
      )}
    </div>
  );
}