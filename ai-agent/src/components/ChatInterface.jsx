import { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import ChatMessage from "./ChatMessage";

const SUGGESTIONS = [
  "What can you help me with?",
  "Remember that I prefer concise answers",
  "What do you know about me so far?",
  "Help me plan my week",
];

export default function ChatInterface() {
  const { messages, sendMessage, loading, error, clearChat, extractingMemory, memories } = useApp();
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    sendMessage(input.trim());
    setInput("");
    textareaRef.current?.focus();
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={s.container}>
      {/* Top bar */}
      <div style={s.topBar}>
        <div style={s.agentInfo}>
          <div style={s.agentDot} />
          <span style={s.agentName}>Gemini Agent</span>
          {extractingMemory && <span style={s.learningBadge}>✨ updating memory...</span>}
        </div>
        <div style={s.topActions}>
          <span style={s.memCount}>🧠 {memories.length} memories</span>
          {messages.length > 0 && (
            <button onClick={clearChat} style={s.clearBtn} title="Clear chat">🗑 Clear</button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div style={s.messages}>
        {messages.length === 0 ? (
          <div style={s.welcome}>
            <div style={s.welcomeIcon}>🤖</div>
            <h2 style={s.welcomeTitle}>AI Agent with Memory Cloud</h2>
            <p style={s.welcomeSub}>
              Powered by Gemini · Remembers you across sessions with Hindsight
            </p>
            {memories.length > 0 && (
              <div style={s.memoryPreview}>
                <div style={s.mpTitle}>🧠 I remember about you:</div>
                {memories.slice(-3).map((m) => (
                  <div key={m.id} style={s.mpItem}>· {m.text}</div>
                ))}
              </div>
            )}
            <div style={s.suggestions}>
              {SUGGESTIONS.map((s2) => (
                <button key={s2} onClick={() => sendMessage(s2)} style={s.suggBtn}>{s2}</button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => <ChatMessage key={m.id} message={m} />)
        )}

        {loading && (
          <div style={s.typingWrap}>
            <div style={s.typingAvatar}>🤖</div>
            <div style={s.typing}>
              <span style={s.dot} /><span style={{ ...s.dot, animationDelay: ".2s" }} /><span style={{ ...s.dot, animationDelay: ".4s" }} />
            </div>
          </div>
        )}

        {error && <div style={s.error}>⚠️ {error}</div>}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={s.inputArea}>
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Message the AI agent... (Enter to send, Shift+Enter for new line)"
          style={s.textarea}
          rows={1}
        />
        <button onClick={handleSend} disabled={!input.trim() || loading} style={{ ...s.sendBtn, opacity: (!input.trim() || loading) ? 0.5 : 1 }}>
          {loading ? "⏳" : "➤"}
        </button>
      </div>
    </div>
  );
}

const s = {
  container: { display: "flex", flexDirection: "column", height: "100%", background: "#f8fafc" },
  topBar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px", background: "#fff", borderBottom: "1px solid #e2e8f0" },
  agentInfo: { display: "flex", alignItems: "center", gap: 8 },
  agentDot: { width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" },
  agentName: { fontWeight: 600, fontSize: 14, color: "#1e293b" },
  learningBadge: { fontSize: 11, color: "#7c3aed", background: "#ede9fe", padding: "2px 8px", borderRadius: 20 },
  topActions: { display: "flex", alignItems: "center", gap: 12 },
  memCount: { fontSize: 12, color: "#7c3aed", fontWeight: 600 },
  clearBtn: { background: "none", border: "none", fontSize: 12, cursor: "pointer", color: "#94a3b8" },
  messages: { flex: 1, overflowY: "auto", padding: "20px 20px 10px" },
  welcome: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400, textAlign: "center" },
  welcomeIcon: { fontSize: 56, marginBottom: 12 },
  welcomeTitle: { fontSize: 22, fontWeight: 700, color: "#1e293b", margin: "0 0 8px" },
  welcomeSub: { color: "#64748b", fontSize: 14, margin: "0 0 20px" },
  memoryPreview: { background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: 12, padding: "12px 16px", marginBottom: 20, textAlign: "left", maxWidth: 400 },
  mpTitle: { fontWeight: 600, fontSize: 13, color: "#7c3aed", marginBottom: 6 },
  mpItem: { fontSize: 13, color: "#6b21a8", lineHeight: 1.7 },
  suggestions: { display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 520 },
  suggBtn: { padding: "8px 14px", borderRadius: 20, border: "1px solid #e2e8f0", background: "#fff", fontSize: 13, cursor: "pointer", color: "#374151", transition: "all .15s" },
  typingWrap: { display: "flex", gap: 8, alignItems: "flex-end", marginBottom: 16 },
  typingAvatar: { fontSize: 24 },
  typing: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, borderBottomLeftRadius: 4, padding: "12px 16px", display: "flex", gap: 4, alignItems: "center" },
  dot: { width: 6, height: 6, borderRadius: "50%", background: "#94a3b8", display: "inline-block", animation: "bounce 1s infinite" },
  error: { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#dc2626", marginBottom: 12 },
  inputArea: { padding: "12px 16px", background: "#fff", borderTop: "1px solid #e2e8f0", display: "flex", gap: 10, alignItems: "flex-end" },
  textarea: { flex: 1, padding: "10px 14px", borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none", resize: "none", lineHeight: 1.6, maxHeight: 120, overflowY: "auto" },
  sendBtn: { width: 44, height: 44, borderRadius: 12, background: "#7c3aed", color: "#fff", border: "none", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
};
