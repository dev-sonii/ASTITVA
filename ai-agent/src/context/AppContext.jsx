import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { callGemini } from "../services/gemini";
import {
  loadLongTermMemories,
  saveLongTermMemories,
  extractMemories,
  buildSystemPrompt,
  clearLongTermMemories,
} from "../services/hindsight";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");
  const [messages, setMessages] = useState([]);
  const [memories, setMemories] = useState(() => loadLongTermMemories());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [memoryPanel, setMemoryPanel] = useState(false);
  const [extractingMemory, setExtractingMemory] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (apiKey) localStorage.setItem("gemini_api_key", apiKey);
  }, [apiKey]);

  useEffect(() => {
    saveLongTermMemories(memories);
  }, [memories]);

  const sendMessage = useCallback(async (content) => {
    if (!apiKey.trim()) { setError("Please enter your Gemini API key in settings."); return; }
    setError("");

    const userMsg = { role: "user", content, id: Date.now() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    try {
      const systemPrompt = buildSystemPrompt(memories);
      const reply = await callGemini(apiKey, newMessages, systemPrompt);
      const assistantMsg = { role: "assistant", content: reply, id: Date.now() + 1 };
      const finalMessages = [...newMessages, assistantMsg];
      setMessages(finalMessages);

      // Extract memories every 4 messages
      if (finalMessages.length % 4 === 0 && finalMessages.length > 0) {
        setExtractingMemory(true);
        const newFacts = await extractMemories(apiKey, finalMessages);
        if (newFacts.length > 0) {
          const newMemories = newFacts.map((text) => ({
            id: Date.now() + Math.random(),
            text,
            timestamp: Date.now(),
            source: "auto",
          }));
          setMemories((prev) => {
            const deduped = [...prev, ...newMemories].filter(
              (m, i, arr) => arr.findIndex((x) => x.text === m.text) === i
            );
            return deduped;
          });
        }
        setExtractingMemory(false);
      }
    } catch (e) {
      setError(e.message || "Something went wrong");
    }
    setLoading(false);
  }, [apiKey, messages, memories]);

  const addMemoryManually = (text) => {
    if (!text.trim()) return;
    setMemories((prev) => [
      ...prev,
      { id: Date.now(), text: text.trim(), timestamp: Date.now(), source: "manual" },
    ]);
  };

  const removeMemory = (id) => setMemories((prev) => prev.filter((m) => m.id !== id));

  const clearChat = () => setMessages([]);

  const clearAllMemories = () => {
    clearLongTermMemories();
    setMemories([]);
  };

  return (
    <AppContext.Provider value={{
      apiKey, setApiKey,
      messages, sendMessage, loading, error,
      memories, addMemoryManually, removeMemory, clearAllMemories,
      memoryPanel, setMemoryPanel,
      extractingMemory,
      clearChat,
      theme, setTheme,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
