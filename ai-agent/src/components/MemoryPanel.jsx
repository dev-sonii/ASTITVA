import { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatMemoryAge } from "../services/hindsight";

export default function MemoryPanel() {
  const { memories, addMemoryManually, removeMemory, clearAllMemories, extractingMemory } = useApp();
  const [newMemory, setNewMemory] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (newMemory.trim()) { addMemoryManually(newMemory); setNewMemory(""); }
  };

  return (
    <div style={s.panel}>
      <div style={s.header}>
        <div>
          <div style={s.title}>🧠 Hindsight Memory Cloud</div>
          <div style={s.subtitle}>{memories.length} memories stored</div>
        </div>
        {extractingMemory && <div style={s.extracting}>✨ Learning...</div>}
      </div>

      {/* Add manual memory */}
      <form onSubmit={handleAdd} style={s.addForm}>
        <input
          value={newMemory}
          onChange={(e) => setNewMemory(e.target.value)}
          placeholder="Add a memory manually..."
          style={s.input}
        />
        <button type="submit" style={s.addBtn}>+</button>
      </form>

      {/* Memory list */}
      <div style={s.list}>
        {memories.length === 0 ? (
          <div style={s.empty}>
            <div style={s.emptyIcon}>💭</div>
            <div>No memories yet.</div>
            <div style={{ fontSize: 12, marginTop: 4, color: "#9ca3af" }}>Chat more and memories will appear automatically.</div>
          </div>
        ) : (
          [...memories].reverse().map((m) => (
            <div key={m.id} style={s.memCard}>
              <div style={s.memContent}>
                <div style={s.memText}>{m.text}</div>
                <div style={s.memMeta}>
                  <span style={{ ...s.sourceBadge, background: m.source === "manual" ? "#dbeafe" : "#dcfce7", color: m.source === "manual" ? "#1d4ed8" : "#15803d" }}>
                    {m.source === "manual" ? "📝 manual" : "🤖 auto"}
                  </span>
                  <span style={s.age}>{formatMemoryAge(m.timestamp)}</span>
                </div>
              </div>
              <button onClick={() => removeMemory(m.id)} style={s.delBtn} title="Remove memory">×</button>
            </div>
          ))
        )}
      </div>

      {memories.length > 0 && (
        <button onClick={() => { if (window.confirm("Clear all memories?")) clearAllMemories(); }} style={s.clearBtn}>
          🗑 Clear all memories
        </button>
      )}
    </div>
  );
}

const s = {
  panel: { display: "flex", flexDirection: "column", height: "100%", padding: "16px", background: "#f8fafc", borderLeft: "1px solid #e2e8f0" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 },
  title: { fontWeight: 700, fontSize: 15, color: "#1e293b" },
  subtitle: { fontSize: 12, color: "#94a3b8", marginTop: 2 },
  extracting: { fontSize: 11, color: "#7c3aed", background: "#ede9fe", padding: "3px 8px", borderRadius: 20, fontWeight: 600, animation: "pulse 1.5s infinite" },
  addForm: { display: "flex", gap: 6, marginBottom: 12 },
  input: { flex: 1, padding: "7px 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, outline: "none", background: "#fff" },
  addBtn: { padding: "7px 14px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: "pointer" },
  list: { flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 },
  empty: { textAlign: "center", color: "#94a3b8", fontSize: 13, marginTop: 40, lineHeight: 1.6 },
  emptyIcon: { fontSize: 32, marginBottom: 8 },
  memCard: { display: "flex", gap: 8, background: "#fff", borderRadius: 10, padding: "10px 12px", border: "1px solid #e2e8f0", alignItems: "flex-start" },
  memContent: { flex: 1 },
  memText: { fontSize: 13, color: "#1e293b", lineHeight: 1.5, marginBottom: 6 },
  memMeta: { display: "flex", gap: 8, alignItems: "center" },
  sourceBadge: { fontSize: 11, padding: "2px 7px", borderRadius: 20, fontWeight: 500 },
  age: { fontSize: 11, color: "#94a3b8" },
  delBtn: { background: "none", border: "none", cursor: "pointer", color: "#cbd5e1", fontSize: 16, padding: "0 2px", lineHeight: 1, flexShrink: 0 },
  clearBtn: { marginTop: 12, width: "100%", padding: "8px", background: "none", border: "1px solid #fca5a5", color: "#ef4444", borderRadius: 8, fontSize: 12, cursor: "pointer" },
};
