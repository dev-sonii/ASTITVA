import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import ChatInterface from "./components/ChatInterface";
import MemoryPanel from "./components/MemoryPanel";
import Settings from "./components/Settings";

function Layout() {
  const { memoryPanel, setMemoryPanel, apiKey } = useApp();
  const [showSettings, setShowSettings] = useState(!apiKey);

  return (
    <div style={s.root}>
      {/* Sidebar */}
      <div style={s.sidebar}>
        <div style={s.logo}>
          <span style={s.logoIcon}>🧠</span>
          <span style={s.logoText}>Hindsight</span>
        </div>
        <nav style={s.nav}>
          <button style={{ ...s.navBtn, ...(memoryPanel ? {} : s.navActive) }} onClick={() => setMemoryPanel(false)}>
            💬 Chat
          </button>
          <button style={{ ...s.navBtn, ...(memoryPanel ? s.navActive : {}) }} onClick={() => setMemoryPanel(true)}>
            🧠 Memory Cloud
          </button>
        </nav>
        <div style={s.sideBottom}>
          <button onClick={() => setShowSettings(true)} style={s.settingsBtn}>
            ⚙️ Settings
          </button>
          {!apiKey && (
            <div style={s.apiWarning}>⚠️ API key needed</div>
          )}
        </div>
      </div>

      {/* Main content */}
      <div style={s.main}>
        {memoryPanel ? <MemoryPanel /> : <ChatInterface />}
      </div>

      {showSettings && <Settings onClose={() => setShowSettings(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', sans-serif; background: #f8fafc; }
        ::-webkit-scrollbar { width: 6px; } 
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }
      `}</style>
      <Layout />
    </AppProvider>
  );
}

const s = {
  root: { display: "flex", height: "100vh", overflow: "hidden" },
  sidebar: { width: 200, background: "#1e293b", display: "flex", flexDirection: "column", padding: "20px 12px", flexShrink: 0 },
  logo: { display: "flex", alignItems: "center", gap: 8, marginBottom: 28, padding: "0 4px" },
  logoIcon: { fontSize: 24 },
  logoText: { color: "#f1f5f9", fontWeight: 700, fontSize: 18 },
  nav: { display: "flex", flexDirection: "column", gap: 4, flex: 1 },
  navBtn: { padding: "9px 12px", borderRadius: 8, border: "none", background: "transparent", color: "#94a3b8", fontSize: 13, fontWeight: 500, cursor: "pointer", textAlign: "left", transition: "all .15s" },
  navActive: { background: "#334155", color: "#f1f5f9" },
  sideBottom: { borderTop: "1px solid #334155", paddingTop: 12 },
  settingsBtn: { width: "100%", padding: "9px 12px", borderRadius: 8, border: "none", background: "transparent", color: "#94a3b8", fontSize: 13, cursor: "pointer", textAlign: "left" },
  apiWarning: { fontSize: 11, color: "#fbbf24", padding: "6px 12px", background: "#451a03", borderRadius: 6, marginTop: 8, textAlign: "center" },
  main: { flex: 1, overflow: "hidden" },
};
