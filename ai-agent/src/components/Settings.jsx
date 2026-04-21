import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Settings({ onClose }) {
  const { apiKey, setApiKey } = useApp();
  const [key, setKey] = useState(apiKey);
  const [show, setShow] = useState(false);

  const save = () => {
    setApiKey(key.trim());
    onClose();
  };

  return (
    <div style={s.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={s.header}>
          <h2 style={s.title}>⚙️ Settings</h2>
          <button onClick={onClose} style={s.closeBtn}>×</button>
        </div>

        <div style={s.section}>
          <label style={s.label}>Gemini API Key</label>
          <div style={s.keyRow}>
            <input
              type={show ? "text" : "password"}
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="AIza..."
              style={s.input}
            />
            <button onClick={() => setShow(!show)} style={s.eyeBtn}>{show ? "🙈" : "👁"}</button>
          </div>
          <div style={s.hint}>
            Get your free key at{" "}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={s.link}>
              aistudio.google.com
            </a>
          </div>
        </div>

        <div style={s.infoBox}>
          <div style={s.infoTitle}>🧠 How Hindsight Memory works</div>
          <ul style={s.infoList}>
            <li>Every 4 messages, Gemini automatically extracts key facts about you</li>
            <li>Memories persist across sessions in your browser's local storage</li>
            <li>You can add/remove memories manually in the Memory panel</li>
            <li>Memories are injected into every conversation as context</li>
          </ul>
        </div>

        <button onClick={save} style={s.saveBtn}>Save Settings</button>
      </div>
    </div>
  );
}

const s = {
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "#fff", borderRadius: 16, padding: 24, width: "100%", maxWidth: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 18, fontWeight: 700 },
  closeBtn: { background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#94a3b8" },
  section: { marginBottom: 20 },
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 },
  keyRow: { display: "flex", gap: 6 },
  input: { flex: 1, padding: "9px 12px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 14, outline: "none", fontFamily: "monospace" },
  eyeBtn: { padding: "9px 12px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, cursor: "pointer", fontSize: 16 },
  hint: { fontSize: 12, color: "#94a3b8", marginTop: 6 },
  link: { color: "#7c3aed" },
  infoBox: { background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: 10, padding: 14, marginBottom: 20 },
  infoTitle: { fontWeight: 600, fontSize: 13, color: "#7c3aed", marginBottom: 8 },
  infoList: { paddingLeft: 16, fontSize: 13, color: "#6b21a8", lineHeight: 1.8 },
  saveBtn: { width: "100%", padding: 12, background: "#7c3aed", color: "#fff", border: "none", borderRadius: 10, fontWeight: 600, fontSize: 15, cursor: "pointer" },
};
