from typing import List
from pydantic import BaseModel


class SimulationRequest(BaseModel):
    threat: str
    severity: str


class TimelineEvent(BaseModel):
    minute: int
    event: str


class AIAnalysis(BaseModel):
    threat: str
    severity: str

    impact: str
    explanation: str
    recovery: str
    report: str
    advisor: str

class TrafficAnalysis(BaseModel):
    orbit: str
    collision_risk: str
    traffic_density: str
    estimated_close_approaches: int
    recommendation: str

class CascadeEvent(BaseModel):
    level: int
    event: str
    severity: str

class OracleScenario(BaseModel):
    scenario: str
    risk: int
    recovery_hours: int
    success_probability: str

class EarthImpact(BaseModel):
    regions: List[str]
    services: List[str]
    estimated_people_affected: int
    economic_loss_billion_usd: float
    risk_level: str

class SimulationResponse(BaseModel):
    threat: str
    severity: str

    risk_score: int

    affected_satellites: int

    communication_loss: int

    gps_accuracy_loss: int

    estimated_recovery_hours: int

    affected_systems: List[str]

    cascade_effects: List[CascadeEvent]

    oracle_scenarios: List[OracleScenario]

    earth_impact: EarthImpact

    traffic_analysis: TrafficAnalysis

    timeline: List[TimelineEvent]

    recommendation: str

    ai_analysis: AIAnalysis