<div align="center">

# 🏙️ Aks-e-Shehr — اکس-ے-شہر
### *City's Reflection*

**Crisis Intelligence & Response Orchestrator**

[![Hackathon](https://img.shields.io/badge/Hackathon-%23AISeekho2026-6366f1?style=for-the-badge)](https://aiseekho.com)
[![Challenge](https://img.shields.io/badge/Challenge-3%20%7C%20Crisis%20Intelligence-ef4444?style=for-the-badge)](#)
[![Stack](https://img.shields.io/badge/Stack-FastAPI%20%2B%20Next.js-22d3ee?style=for-the-badge)](#)
[![AI](https://img.shields.io/badge/AI-Google%20Antigravity%20%2B%20Gemini-f59e0b?style=for-the-badge)](#)

> **A multi-agent AI simulation** orchestrated by Google Antigravity that ingests chaotic Roman Urdu  
> social media signals from Lahore, detects contradictions in real-time using a 3-agent pipeline,  
> and streams a live crisis response plan to a mobile-first dark-mode command dashboard.

</div>

---

## 📺 Demo Scenario

**City:** Lahore, Pakistan  
**Event:** Urban Flash Flood — Johar Town  
**Time:** 2026-05-18, 14:23 PKT

Six Roman Urdu messages hit social media — but **one is a deliberate contradiction**:

> *"Johar Town mein paani bhar gaya, road completely block hai..."*  
> *"Johar Town E block ke nazdik 3 feet paani hai. Bijli bhi gayi..."*  
> *"Johar Town sector D mein 1 family phans gayi hai. Urgent help chahiye..."*  
> *"UPDATE: Johar Town ka saara paani nikal gaya! Roads bilkul clear hain."* ← **⚠ Fake/Contradiction**

The Antigravity system ingests all signals, **spots the contradiction**, discards the fake update based on overwhelming consensus, cross-references a PMD weather alert, confirms the crisis at **95% confidence**, and deploys a full response plan — all streamed live to the UI.

---

## 🧠 How It Works — The 3-Agent Pipeline

```text
mock_signals.json (6 signals + 1 contradiction)
       │
       ▼
┌──────────────────────────────────────────────────────┐
│  AGENT 1 — SENTINEL  🟡                              │
│  • Reads 6 Roman Urdu social signals                 │
│  • Calls Gemini to extract: location, crisis type,   │
│    severity, confidence score                        │
│  Output: { location: "Johar Town",                   │
│            crisis_type: "Urban Flooding",            │
│            severity: HIGH, confidence: 0.90 }        │
└──────────────────────┬───────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────┐
│  AGENT 2 — TRIANGULATION  🔵                         │
│  • Detects contradictions (Signal 6 vs Consensus)    │
│  • Cross-references Sentinel output with PMD         │
│    official weather alert                            │
│  • Discards outlier — confirms with 95% confidence  │
│  Output: { confirmed: true,                          │
│            confidence_level: "HIGH",                 │
│            confidence_score: 0.95 }                  │
└──────────────────────┬───────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────┐
│  AGENT 3 — STRATEGIST  🟠                            │
│  • Generates prioritized emergency action plan       │
│  • Outputs geo-coordinates for map overlays          │
│  Actions:                                            │
│    [P1] Traffic Police: Reroute via Canal Road       │
│    [P2] WASA: Dispatch pump unit to Sector D         │
│    [P3] Rescue 1122: Extract trapped family          │
│    [P4] PDMA: Broadcast SMS citizen alert            │
└──────────────────────────────────────────────────────┘
                       │
                       ▼  Server-Sent Events (SSE)
┌──────────────────────────────────────────────────────┐
│  FRONTEND DASHBOARD                                  │
│  • Live terminal streams every agent reasoning step  │
│  • Map draws red flood zone + animated green reroute │
│  • Agent status badges: idle → running → done        │
└──────────────────────────────────────────────────────┘
```

---

## 📊 Baseline Comparison — Agentic vs. Standard AI

How does our multi-agent Antigravity system outperform a standard, non-agentic LLM prompt?

| Feature | Standard LLM (Summarizer) | Aks-e-Shehr (Agentic Pipeline) |
|---|---|---|
| **Contradiction Handling** | Blindly summarizes all input — including the fake "water is clear" report — creating a confused output. | Triangulation Agent actively debates the signals, detects the anomaly, and explicitly discards the fake news before acting. |
| **Action Execution** | Outputs a generic text list of advice (e.g., *"You should call the police."*) | Strategist Agent outputs targeted geo-coordinates and specific agency dispatch orders (WASA, Rescue 1122) that update the UI map state. |
| **Traceability** | A single black-box output with no reasoning visible. | Terminal UI streams the exact reasoning step-by-step so human operators can audit and trust the decision. |

---

## 🗂️ Project Structure

```text
aks-e-sher/
│
├── backend/                        # Python — FastAPI + Antigravity Agents
│   ├── main.py                     # FastAPI app, SSE /api/analyze endpoint
│   ├── pipeline.py                 # Sequential agent orchestrator
│   ├── models.py                   # Pydantic schemas (I/O contracts)
│   ├── agents/
│   │   ├── sentinel_agent.py       # Agent 1: Roman Urdu NLU
│   │   ├── triangulation_agent.py  # Agent 2: Weather cross-ref & contradiction handling
│   │   └── strategist_agent.py     # Agent 3: Response plan + map coords
│   ├── data/
│   │   └── mock_signals.json       # 6 Roman Urdu signals (incl. 1 fake) + PMD alert
│   ├── requirements.txt
│   └── .env.example                # Template — copy to .env
│
└── frontend/                       # Next.js 14 + Tailwind + React-Leaflet
    ├── app/
    │   ├── page.tsx                # Main dashboard page
    │   ├── layout.tsx              # Root layout + SEO
    │   └── globals.css             # Dark theme, animations
    ├── components/
    │   ├── CrisisMap.tsx           # Leaflet map: flood zone + reroute line
    │   ├── AgentTerminal.tsx       # Live log terminal (SSE consumer)
    │   └── StatusBadge.tsx         # Agent status indicator
    └── lib/
        └── useAgentStream.ts       # Custom EventSource SSE hook
```

---

## ⚙️ Prerequisites

Make sure you have these installed before running:

| Tool | Version | How to Check |
|---|---|---|
| Python | 3.10+ | `python --version` |
| Node.js | 18+ | `node --version` |
| npm | 9+ | `npm --version` |
| Git | Any | `git --version` |

You also need a **Google Gemini API key** (free tier works):

1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Click **"Get API key"** → Create API key
3. Copy the key (starts with `AIza...`)

> **⚠️ No key?** No problem. All 3 agents have **deterministic fallbacks** — the demo always works even without a Gemini key.

---

## 🚀 Quick Start (Run Locally)

Open **two terminal windows** from the project root.

### Terminal 1 — Backend (FastAPI)

```bash
# 1. Enter the backend directory
cd backend

# 2. Create and activate a virtual environment
python -m venv venv

# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Set your Gemini API key
copy .env.example .env       # Windows
# cp .env.example .env       # macOS/Linux
# Then open .env and set: GEMINI_API_KEY=your_key_here

# 5. Start the server
uvicorn main:app --reload --port 8000
```

✅ Backend is ready when you see:

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

---

### Terminal 2 — Frontend (Next.js)

```bash
# 1. Enter the frontend directory
cd frontend

# 2. Install Node dependencies
npm install

# 3. Start the dev server
npm run dev
```

✅ Frontend is ready when you see:

```
▲ Next.js 14.2.3
✓ Ready in ~5s
- Local: http://localhost:3000
```

---

### Open the App

Go to **[http://localhost:3000](http://localhost:3000)** in your browser and click the purple **`▶ ANALYZE CRISIS`** button.

---

## 🎮 How to Demo (30-Second Walkthrough)

1. **Open** `http://localhost:3000` — dark mobile-first dashboard loads
2. **Top half** — Leaflet map centered on Lahore (Johar Town area)
3. **Bottom half** — Dark terminal, empty, waiting for analysis
4. **Click `▶ ANALYZE CRISIS`** in the header
5. Watch the terminal stream live:
   - 🟡 **Sentinel** — parses all 6 Roman Urdu signals
   - 🔵 **Triangulation** — detects the fake "roads are clear" signal, discards it, cross-references PMD alert, confirms **95% HIGH confidence**
   - 🟠 **Strategist** — outputs 4 prioritized agency response actions
6. The **map animates** — red polygon marks the Johar Town flood zone, animated green dashed line shows Canal Road reroute
7. **Status badges** in the header tick: `idle → running → done` for each agent

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **AI / Orchestration** | Google Antigravity + Gemini 1.5 Flash | Multi-agent reasoning, NLU, contradiction detection |
| **Backend** | Python 3.10 + FastAPI | SSE streaming, agent pipeline |
| **Frontend** | Next.js 14 + React 18 | Mobile-first crisis dashboard |
| **Styling** | Tailwind CSS | Dark theme, micro-animations |
| **Map** | React-Leaflet + CartoDB Dark | Crisis zone visualization |
| **Data** | Local JSON only | Simulation — no database needed |
| **Streaming** | Server-Sent Events (SSE) | Real-time agent log delivery |

---

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check — returns `{ status: "ok" }` |
| `GET` | `/api/analyze` | Runs the full 3-agent pipeline, returns SSE stream |

### SSE Event Schema

```json
{ "type": "pipeline_start",  "message": "..." }
{ "type": "agent_start",     "agent": "Sentinel",      "message": "..." }
{ "type": "agent_log",       "agent": "Triangulation", "message": "..." }
{ "type": "agent_complete",  "agent": "Strategist",    "data": { ... } }
{ "type": "pipeline_complete","message": "..." }
{ "type": "stream_end" }
```

---

## ⚠️ Simulation Constraints (By Design)

This is a **hackathon prototype** — intentionally scoped for the 48-hour challenge:

| Constraint | Reason |
|---|---|
| ❌ No real web scraper | Data comes from `mock_signals.json` only |
| ❌ No database | No persistence needed for demo |
| ❌ No live third-party APIs | PMD alert is a static JSON object |
| ❌ No authentication | Out of scope for prototype |
| ✅ Deterministic fallbacks | Demo always runs even without an API key |

---

## 👨‍💻 Team

Built for **#AISeekho2026 · Challenge 3: Crisis Intelligence & Response Orchestrator**

| Name | Role |
|---|---|
| **Muhammad Mudassar** | Team Lead — Backend, Agent Pipeline, Architecture, Map Visualization, Frontend |
| **Ammar Haider** | UI/UX |

*Software Engineering, UET Taxila*

---

<div align="center">

*"Aks-e-Shehr" — اکس-ے-شہر — City's Reflection*

*When AI listens to the city's cry.*

</div>