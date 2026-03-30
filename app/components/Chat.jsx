"use client";
import { useState, useRef, useEffect } from "react";
import TypewriterText from "./TypewriterText";

const inputStyle = {
  width: "100%", padding: "14px", fontSize: "14px", resize: "none",
  background: "#0a0a0f", border: "0.5px solid #1e1e2e", borderRadius: "12px",
  color: "#f0eeff", outline: "none", fontFamily: "inherit",
};

const btnStyle = (loading) => ({
  width: "100%", padding: "14px", fontSize: "14px", fontWeight: 500,
  background: loading ? "#1e1e2e" : "#6c63ff",
  color: loading ? "#6b6b80" : "#fff",
  border: "none", borderRadius: "12px",
  cursor: loading ? "not-allowed" : "pointer",
  transition: "all 0.2s", fontFamily: "inherit",
});

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    setMessages((m) => [...m, { role: "ai", text: data.reply, id: Date.now() }]);
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", height: "100%" }}>

      {/* Message list */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column", gap: "12px",
        overflowY: "auto", minHeight: "300px", maxHeight: "380px", paddingRight: "4px",
      }}>
        {messages.length === 0 && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontSize: "14px", color: "#2e2e3a", textAlign: "center" }}>
              Start a conversation with your coach
            </p>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={m.id ?? i} style={{
            padding: "12px 16px", fontSize: "14px", lineHeight: 1.65,
            borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
            background: m.role === "user" ? "#6c63ff" : "#1a1a2a",
            color: m.role === "user" ? "#fff" : "#c4c4d4",
            border: m.role === "ai" ? "0.5px solid #1e1e2e" : "none",
            alignSelf: m.role === "user" ? "flex-end" : "flex-start",
            maxWidth: "82%",
          }}>
            {m.role === "ai"
              ? <TypewriterText text={m.text} speed={18} />
              : m.text
            }
          </div>
        ))}

        {loading && (
          <div style={{
            padding: "12px 16px", fontSize: "14px",
            borderRadius: "16px 16px 16px 4px",
            background: "#1a1a2a", color: "#6b6b80",
            border: "0.5px solid #1e1e2e",
            alignSelf: "flex-start", maxWidth: "82%",
            display: "flex", gap: "6px", alignItems: "center",
          }}>
            <span style={{ animation: "blink 1s step-end infinite" }}>●</span>
            <span style={{ animation: "blink 1s step-end infinite 0.35s" }}>●</span>
            <span style={{ animation: "blink 1s step-end infinite 0.7s" }}>●</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <textarea
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Ask anything… (Enter to send)"
        style={inputStyle}
      />
      <button onClick={send} disabled={loading} style={btnStyle(loading)}>
        Send message
      </button>
    </div>
  );
}