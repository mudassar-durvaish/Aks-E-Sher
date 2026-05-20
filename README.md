# 🏙️ Aks-e-Shehr (اکس-ے-شہر) — City's Reflection
### Crisis Intelligence & Response Orchestrator · #AISeekho2026 Challenge 3

> A multi-agent AI simulation that detects and responds to the Lahore Urban Flood scenario using Google Gemini and a sequential 3-agent pipeline, streamed live to a mobile-first dark-mode UI.

---

## ⚡ Quick Start

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt

# Create your .env file
copy .env.example .env
# Edit .env and add your GEMINI_API_KEY

uvicorn main:app --reload --port 8000
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
# Open http://localhost:3000
```

---

## 🧠 Agent Pipeline

| Agent | Role | Output |
|---|---|---|
| **Sentinel** | Parses 5 Roman Urdu signals via Gemini | `location, crisis_type, severity, confidence` |
| **Triangulation** | Cross-refs with PMD weather alert | `confidence_score: 0.94, level: HIGH` |
| **Strategist** | Generates response plan + map data | `actions[], reroute_path, dispatch_point` |

## 🗺️ Data Flow
```
mock_signals.json → Sentinel → Triangulation → Strategist → SSE Stream → UI
```

## ⚠️ Simulation Notice
This is a **hackathon prototype**. No web scraping, no database, no live APIs.
All data comes from `backend/data/mock_signals.json`.
