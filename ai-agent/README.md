# 🧠 AI Agent — Hindsight Memory Cloud

A React + Vite AI chat agent powered by **Gemini 1.5 Flash** with **Hindsight persistent memory**.

## Features
- 💬 Full chat with Gemini 1.5 Flash
- 🧠 Auto memory extraction every 4 messages
- ☁️ Memory Cloud panel — view, add, delete memories
- 💾 Memories persist across browser sessions (localStorage)
- 📝 Manual memory adding
- 🎨 Clean light UI, no login required
- ✨ Markdown + code block rendering

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the app
npm run dev

# 3. Open http://localhost:5173
# 4. Click Settings and paste your Gemini API key
```

## Get a Free Gemini API Key
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Paste it in Settings inside the app

## How Memory Works
- Every 4 messages, Gemini reads the conversation and extracts 1-3 key facts
- Facts are stored in `localStorage` — they survive page refreshes
- On every new message, memories are injected into the system prompt
- You can manually add memories or delete any memory from the Memory Cloud panel

## File Structure
```
src/
  App.jsx                   # Main layout
  main.jsx                  # Entry point
  context/
    AppContext.jsx           # Global state (chat, memories, settings)
  components/
    ChatInterface.jsx        # Chat UI with suggestions
    ChatMessage.jsx          # Message bubbles with markdown
    MemoryPanel.jsx          # Hindsight Memory Cloud panel
    Settings.jsx             # API key + info modal
  services/
    gemini.js                # Gemini 1.5 Flash API calls
    hindsight.js             # Memory extraction, storage, prompt building
```
