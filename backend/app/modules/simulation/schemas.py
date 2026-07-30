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
    recovery: str
    report: str


class SimulationResponse(BaseModel):
    threat: str
    severity: str

    risk_score: int

    affected_satellites: int

    communication_loss: int

    gps_accuracy_loss: int

    estimated_recovery_hours: int

    affected_systems: List[str]

    timeline: List[TimelineEvent]

    recommendation: str

    ai_analysis: AIAnalysis