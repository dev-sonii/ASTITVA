// Hindsight Memory Cloud Service
// Manages short-term (session) + long-term (localStorage) memory

const STORAGE_KEY = "hindsight_memories";
const MAX_LONG_TERM = 100;

// ── Persistence ────────────────────────────────────────────────────────────
export function loadLongTermMemories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function saveLongTermMemories(memories) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories.slice(-MAX_LONG_TERM)));
  } catch (e) { console.warn("Memory save failed", e); }
}

export function clearLongTermMemories() {
  localStorage.removeItem(STORAGE_KEY);
}

// ── Memory extraction using Gemini ─────────────────────────────────────────
export async function extractMemories(apiKey, conversation) {
  if (conversation.length < 2) return [];

  const text = conversation
    .slice(-6)
    .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
    .join("\n");

  const prompt = `Extract 1-3 short memory facts from this conversation that would be useful to remember for future conversations.
Return ONLY a JSON array of strings, no explanation. Each string max 20 words.
Example: ["User prefers Python over JavaScript", "User is building a recommendation system"]

Conversation:
${text}

JSON array only:`;

  const { callGemini } = await import("./gemini.js");
  try {
    const result = await callGemini(apiKey, [{ role: "user", content: prompt }]);
    const clean = result.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

// ── Build system prompt with memories ─────────────────────────────────────
export function buildSystemPrompt(memories, customPrompt = "") {
  const base = customPrompt ||
    "You are a helpful, intelligent AI assistant. Be concise, friendly, and accurate.";

  if (memories.length === 0) return base;

  const memBlock = memories
    .slice(-20)
    .map((m, i) => `${i + 1}. ${m.text}`)
    .join("\n");

  return `${base}

## What you remember about the user (Hindsight Memory):
${memBlock}

Use this context naturally — don't explicitly list memories unless asked.`;
}

// ── Format memory for display ───────────────────────────────────────────────
export function formatMemoryAge(timestamp) {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}
