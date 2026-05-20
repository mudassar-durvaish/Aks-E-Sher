"""
Aks-e-Shehr FastAPI Backend
Exposes a single SSE endpoint: GET /api/analyze
"""
import json
import asyncio
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

load_dotenv()

from pipeline import run_pipeline

app = FastAPI(title="Aks-e-Shehr Crisis Intelligence API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "Aks-e-Shehr API"}


@app.get("/api/analyze")
async def analyze():
    """
    SSE stream — runs the full 3-agent pipeline and streams events.
    Frontend connects via EventSource('/api/analyze').
    """

    async def event_generator():
        async for event in run_pipeline():
            payload = json.dumps(event)
            yield f"data: {payload}\n\n"
            await asyncio.sleep(0)  # yield control to event loop

        # Signal stream end
        yield "data: {\"type\": \"stream_end\"}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )
