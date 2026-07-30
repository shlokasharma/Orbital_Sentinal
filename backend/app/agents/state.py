from typing import TypedDict, List


class MissionState(TypedDict):
    threat: str
    severity: str

    affected: int
    signal_loss: int
    health_loss: int
    systems: List[str]

    impact: str
    cascade: list
    recovery: str
    report: str
    earth: dict
    explanation: str
    advisor: str
    oracle: list
    traffic: dict