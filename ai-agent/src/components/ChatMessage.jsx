import { useState } from "react";

// Simple markdown renderer without external deps
function renderMarkdown(text) {
  // Code blocks
  text = text.replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) =>
    `<pre style="background:#1e293b;color:#e2e8f0;padding:14px;border-radius:8px;overflow-x:auto;font-family:'JetBrains Mono',monospace;font-size:13px;margin:8px 0"><code>${escHtml(code.trim())}</code></pre>`
  );
  // Inline code
  text = text.replace(/`([^`]+)`/g, '<code style="background:#f1f5f9;color:#7c3aed;padding:2px 6px;border-radius:4px;font-family:monospace;font-size:13px">$1</code>');
  // Bold
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Italic
  text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
  // Headers
  text = text.replace(/^### (.+)$/gm, '<h3 style="font-size:15px;margin:10px 0 4px">$1</h3>');
  text = text.replace(/^## (.+)$/gm, '<h2 style="font-size:17px;margin:12px 0 4px">$1</h2>');
  text = text.replace(/^# (.+)$/gm, '<h1 style="font-size:19px;margin:14px 0 6px">$1</h1>');
  // Lists
  text = text.replace(/^\s*[-*] (.+)$/gm, '<li style="margin:3px 0;padding-left:4px">$1</li>');
  text = text.replace(/(<li.*<\/li>\n?)+/g, (m) => `<ul style="padding-left:20px;margin:6px 0">${m}</ul>`);
  // Numbered lists
  text = text.replace(/^\d+\. (.+)$/gm, '<li style="margin:3px 0">$1</li>');
  // Paragraphs
  text = text.replace(/\n\n/g, '</p><p style="margin:6px 0">');
  return text;
}

function escHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export default function ChatMessage({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const copy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ ...s.wrap, justifyContent: isUser ? "flex-end" : "flex-start" }}>
      {!isUser && <div style={s.avatar}>🤖</div>}
      <div style={{ ...s.bubble, ...(isUser ? s.userBubble : s.aiBubble), maxWidth: isUser ? "70%" : "85%" }}>
        {isUser ? (
          <div style={s.userText}>{message.content}</div>
        ) : (
          <div
            style={s.aiText}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(message.content) }}
          />
        )}
        <div style={s.actions}>
          <span style={s.time}>{new Date(message.id).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          {!isUser && (
            <button onClick={copy} style={s.copyBtn} title="Copy">
              {copied ? "✓ copied" : "copy"}
            </button>
          )}
        </div>
      </div>
      {isUser && <div style={s.avatar}>👤</div>}
    </div>
  );
}

const s = {
  wrap: { display: "flex", gap: 8, alignItems: "flex-end", marginBottom: 16 },
  avatar: { fontSize: 24, flexShrink: 0, marginBottom: 4 },
  bubble: { borderRadius: 16, padding: "12px 14px", position: "relative" },
  userBubble: { background: "#7c3aed", color: "#fff", borderBottomRightRadius: 4 },
  aiBubble: { background: "#fff", border: "1px solid #e2e8f0", borderBottomLeftRadius: 4, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" },
  userText: { fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap" },
  aiText: { fontSize: 14, lineHeight: 1.7, color: "#1e293b" },
  actions: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 },
  time: { fontSize: 11, opacity: 0.5 },
  copyBtn: { fontSize: 11, background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 0 },
};
