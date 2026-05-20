"""
Strategist Agent — Agent 3
Generates the emergency response plan + map overlay data.
"""
import json
import os
import re
from typing import AsyncGenerator, Dict, Any
import google.generativeai as genai

from models import ExtractedCrisis, TriangulationResult, StrategyPlan, ActionItem, MapData


def _configure_genai():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise EnvironmentError("GEMINI_API_KEY not set.")
    genai.configure(api_key=api_key)
    return genai.GenerativeModel("gemini-flash-latest")


# Johar Town, Lahore hardcoded coordinates for the simulation
JOHAR_TOWN_CENTER = [31.4697, 74.2728]
FLOOD_ZONE_POLYGON = [
    [31.4760, 74.2640],
    [31.4760, 74.2860],
    [31.4590, 74.2860],
    [31.4590, 74.2640],
]
REROUTE_PATH = [
    [31.4697, 74.2728],
    [31.4810, 74.2950],
    [31.4939, 74.3302],
]
DISPATCH_POINT = [31.4720, 74.3050]

PROMPT_TEMPLATE = """You are the Strategist Agent in the Aks-e-Shehr Crisis Intelligence System.

A crisis has been confirmed. Generate a structured emergency response action plan.
Return ONLY valid JSON. No markdown, no explanation.

Confirmed Crisis:
{crisis}

Triangulation Result:
{triangulation}

Return this exact JSON structure:
{{
  "actions": [
    {{"priority": 1, "action": "...", "agency": "...", "target_location": "..."}},
    {{"priority": 2, "action": "...", "agency": "...", "target_location": "..."}},
    {{"priority": 3, "action": "...", "agency": "...", "target_location": "..."}}
  ],
  "estimated_response_time": "X minutes",
  "priority_level": "CRITICAL|HIGH|MEDIUM",
  "executive_summary": "One sentence summary of the response plan"
}}
"""


async def run_strategist(
    crisis: ExtractedCrisis,
    triangulation: TriangulationResult,
) -> AsyncGenerator[dict, None]:

    yield {"type": "agent_log", "agent": "Strategist", "message": "▶ Confirmed crisis received. Generating response plan..."}
    yield {"type": "agent_log", "agent": "Strategist", "message": f"  › Epicenter: {crisis.location} | Severity: {crisis.severity}"}
    yield {"type": "agent_log", "agent": "Strategist", "message": f"  › Intelligence confidence: {triangulation.confidence_level.upper()} ({triangulation.confidence_score:.0%})"}
    yield {"type": "agent_log", "agent": "Strategist", "message": "▶ Querying Gemini for optimal response strategy..."}

    try:
        model = _configure_genai()
        prompt = PROMPT_TEMPLATE.format(
            crisis=json.dumps(crisis.model_dump(), indent=2),
            triangulation=json.dumps(triangulation.model_dump(), indent=2),
        )
        response = model.generate_content(prompt)
        raw = response.text.strip()
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
        parsed = json.loads(raw)
        actions = [ActionItem(**a) for a in parsed["actions"]]
        plan = StrategyPlan(
            actions=actions,
            estimated_response_time=parsed.get("estimated_response_time", "15 minutes"),
            priority_level=parsed.get("priority_level", "HIGH"),
            executive_summary=parsed.get("executive_summary", "Emergency response deployed."),
            map_data=MapData(
                flood_zone_coords=FLOOD_ZONE_POLYGON,
                reroute_path=REROUTE_PATH,
                crisis_center=JOHAR_TOWN_CENTER,
                dispatch_point=DISPATCH_POINT,
            ),
        )

    except Exception as e:
        yield {"type": "agent_log", "agent": "Strategist", "message": f"  ⚠ Gemini unavailable ({e}). Using rule-based strategy..."}
        plan = StrategyPlan(
            actions=[
                ActionItem(priority=1, action="Reroute all inbound traffic from Johar Town Main Blvd to Canal Road via alternate corridors", agency="Lahore Traffic Police", target_location="Johar Town → Canal Road"),
                ActionItem(priority=2, action="Dispatch WASA mobile pump unit to Johar Town Sector D immediately. Target: 3-foot water level zone", agency="WASA Lahore", target_location="Johar Town Sector D"),
                ActionItem(priority=3, action="Rescue trapped family in Johar Town Sector D ground floor — coordinate with Rescue 1122", agency="Rescue 1122", target_location="Johar Town Sector D"),
                ActionItem(priority=4, action="Issue citizen advisory via PDMA SMS broadcast — avoid Johar Town for next 12 hours", agency="PDMA Punjab", target_location="Lahore District"),
            ],
            estimated_response_time="12 minutes",
            priority_level="CRITICAL",
            executive_summary="Multi-agency response: traffic rerouted via Canal Road, WASA dispatched, rescue team en route to trapped family.",
            map_data=MapData(
                flood_zone_coords=FLOOD_ZONE_POLYGON,
                reroute_path=REROUTE_PATH,
                crisis_center=JOHAR_TOWN_CENTER,
                dispatch_point=DISPATCH_POINT,
            ),
        )

    for action in plan.actions:
        yield {
            "type": "agent_log",
            "agent": "Strategist",
            "message": f"  [P{action.priority}] {action.agency}: {action.action}",
        }

    yield {"type": "agent_log", "agent": "Strategist", "message": f"  ⏱ Estimated response time: {plan.estimated_response_time}"}
    yield {"type": "agent_log", "agent": "Strategist", "message": "▶ Pushing map overlays to frontend..."}
    yield {
        "type": "agent_complete",
        "agent": "Strategist",
        "message": plan.executive_summary,
        "data": plan.model_dump(),
    }
