from typing import TypedDict, List


class MissionState(TypedDict):
    threat: str
    severity: str

    affected: int
    signal_loss: int
    health_loss: int
    systems: List[str]

    impact: str
    recovery: str
    report: str