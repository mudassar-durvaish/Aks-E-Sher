"""
Pipeline — Orchestrates the three agents sequentially.
Yields SSE-compatible dicts consumed by main.py's streaming endpoint.
"""
import json
import asyncio
from pathlib import Path
from typing import AsyncGenerator

from models import ExtractedCrisis, TriangulationResult
from agents.sentinel_agent import run_sentinel
from agents.triangulation_agent import run_triangulation
from agents.strategist_agent import run_strategist


DATA_PATH = Path(__file__).parent / "data" / "mock_signals.json"


async def run_pipeline() -> AsyncGenerator[dict, None]:
    """Master generator: runs Sentinel → Triangulation → Strategist."""

    yield {
        "type": "pipeline_start",
        "message": "╔══════════════════════════════════════════════╗",
    }
    yield {
        "type": "pipeline_start",
        "message": "║   AKS-E-SHEHR CRISIS INTELLIGENCE PIPELINE  ║",
    }
    yield {
        "type": "pipeline_start",
        "message": "╚══════════════════════════════════════════════╝",
    }
    yield {
        "type": "pipeline_start",
        "message": "Scenario: Lahore Urban Flood — 2026-05-18 14:23 PKT",
    }

    # Load data
    raw = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    signals = raw["signals"]
    weather_alert = raw["weather_alert"]

    await asyncio.sleep(0.5)

    # ── Agent 1: Sentinel ─────────────────────────────────
    yield {"type": "agent_start", "agent": "Sentinel", "message": "AGENT 1 — SENTINEL: Roman Urdu NLU & Signal Extraction"}
    sentinel_data: dict = {}
    async for event in run_sentinel(signals):
        yield event
        if event["type"] == "agent_complete":
            sentinel_data = event["data"]
        await asyncio.sleep(0.2)

    crisis = ExtractedCrisis(**sentinel_data)
    await asyncio.sleep(0.5)

    # ── Agent 2: Triangulation ────────────────────────────
    yield {"type": "agent_start", "agent": "Triangulation", "message": "AGENT 2 — TRIANGULATION: Weather Alert Cross-Reference"}
    triangulation_data: dict = {}
    async for event in run_triangulation(crisis, weather_alert):
        yield event
        if event["type"] == "agent_complete":
            triangulation_data = event["data"]
        await asyncio.sleep(0.2)

    triangulation = TriangulationResult(**triangulation_data)
    await asyncio.sleep(0.5)

    # ── Agent 3: Strategist ───────────────────────────────
    yield {"type": "agent_start", "agent": "Strategist", "message": "AGENT 3 — STRATEGIST: Emergency Response Plan Generation"}
    async for event in run_strategist(crisis, triangulation):
        yield event
        await asyncio.sleep(0.2)

    await asyncio.sleep(0.5)
    yield {
        "type": "pipeline_complete",
        "message": "═══ PIPELINE COMPLETE — CRISIS RESPONSE DEPLOYED ═══",
    }
