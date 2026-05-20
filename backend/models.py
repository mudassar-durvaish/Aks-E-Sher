from pydantic import BaseModel
from typing import List, Optional


class ExtractedCrisis(BaseModel):
    location: str
    crisis_type: str
    severity: str
    affected_areas: List[str]
    signal_count: int
    keywords: List[str]
    raw_summary: str
    confidence: float


class TriangulationResult(BaseModel):
    confirmed: bool
    confidence_score: float
    confidence_level: str
    corroborating_factors: List[str]
    triangulation_summary: str


class ActionItem(BaseModel):
    priority: int
    action: str
    agency: str
    target_location: str


class MapData(BaseModel):
    flood_zone_coords: List[List[float]]
    reroute_path: List[List[float]]
    crisis_center: List[float]
    dispatch_point: List[float]


class StrategyPlan(BaseModel):
    actions: List[ActionItem]
    estimated_response_time: str
    priority_level: str
    map_data: MapData
    executive_summary: str


class SSEEvent(BaseModel):
    type: str
    agent: Optional[str] = None
    message: Optional[str] = None
    data: Optional[dict] = None
