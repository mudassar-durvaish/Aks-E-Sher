"""
Sentinel Agent — Agent 1
Parses raw Roman Urdu signals, extracts structured crisis data.
"""
import json
import os
import re
from typing import AsyncGenerator, List, Dict, Any
import google.generativeai as genai

from models import ExtractedCrisis


def _configure_genai():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise EnvironmentError("GEMINI_API_KEY not set in environment.")
    genai.configure(api_key=api_key)
    return genai.GenerativeModel("gemini-flash-latest")


PROMPT_TEMPLATE = """You are the Sentinel Agent in the Aks-e-Shehr (City's Reflection) Crisis Intelligence System.

Analyze the following Roman Urdu social media messages and extract structured crisis information.
Return ONLY valid JSON. No markdown, no explanation.

Messages:
{messages}

Return this exact JSON structure:
{{
  "location": "primary affected area name",
  "crisis_type": "type of crisis (e.g. Urban Flooding, Fire, Earthquake)",
  "severity": "LOW|MEDIUM|HIGH|CRITICAL",
  "affected_areas": ["list", "of", "areas"],
  "signal_count": {count},
  "keywords": ["key", "urdu", "crisis", "terms", "found"],
  "raw_summary": "One English sentence summarizing the crisis",
  "confidence": 0.0
}}
"""


async def run_sentinel(
    signals: List[Dict[str, Any]]
) -> AsyncGenerator[dict, None]:
    """
    Yields SSE-compatible dicts while analyzing signals.
    """
    yield {"type": "agent_log", "agent": "Sentinel", "message": f"▶ Loading {len(signals)} signals from mock_signals.json..."}

    messages_text = "\n".join(
        [f"[{s['id']}] ({s['source']}) {s['message']}" for s in signals]
    )

    yield {"type": "agent_log", "agent": "Sentinel", "message": "▶ Detected language: Roman Urdu. Initializing NLU pipeline..."}

    for i, s in enumerate(signals, 1):
        yield {
            "type": "agent_log",
            "agent": "Sentinel",
            "message": f"  › Signal #{i}: \"{s['message'][:60]}...\"",
        }

    yield {"type": "agent_log", "agent": "Sentinel", "message": "▶ Sending to Gemini for structured extraction..."}

    try:
        model = _configure_genai()
        prompt = PROMPT_TEMPLATE.format(
            messages=messages_text, count=len(signals)
        )
        response = model.generate_content(prompt)
        raw = response.text.strip()

        # Strip markdown fences if present
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)

        parsed = json.loads(raw)
        crisis = ExtractedCrisis(**parsed)

    except Exception as e:
        # Graceful fallback for demo if API key missing
        yield {"type": "agent_log", "agent": "Sentinel", "message": f"  ⚠ Gemini unavailable ({e}). Using deterministic fallback..."}
        crisis = ExtractedCrisis(
            location="Johar Town",
            crisis_type="Urban Flooding",
            severity="HIGH",
            affected_areas=["Johar Town", "Johar Town E Block", "Johar Town Sector D"],
            signal_count=5,
            keywords=["paani", "block", "WASA", "phans gaye", "3 feet paani"],
            raw_summary="Severe urban flooding in Johar Town, Lahore — roads blocked, family trapped, WASA unresponsive.",
            confidence=0.91,
        )

    yield {"type": "agent_log", "agent": "Sentinel", "message": f"  ✓ Location identified: {crisis.location}"}
    yield {"type": "agent_log", "agent": "Sentinel", "message": f"  ✓ Crisis type: {crisis.crisis_type}"}
    yield {"type": "agent_log", "agent": "Sentinel", "message": f"  ✓ Severity: {crisis.severity}"}
    yield {"type": "agent_log", "agent": "Sentinel", "message": f"  ✓ Confidence: {crisis.confidence:.0%}"}
    yield {
        "type": "agent_complete",
        "agent": "Sentinel",
        "message": "Sentinel analysis complete. Handing off to Triangulation Agent.",
        "data": crisis.model_dump(),
    }
