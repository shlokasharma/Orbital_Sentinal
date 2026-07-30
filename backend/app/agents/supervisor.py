from langgraph.graph import StateGraph, END

from app.agents.state import MissionState
from app.agents.impact_agent import impact_agent
from app.agents.recovery_agent import recovery_agent
from app.agents.report_agent import report_agent


builder = StateGraph(MissionState)

builder.add_node("impact", impact_agent)
builder.add_node("recovery", recovery_agent)
builder.add_node("report", report_agent)

builder.set_entry_point("impact")

builder.add_edge("impact", "recovery")
builder.add_edge("recovery", "report")
builder.add_edge("report", END)

graph = builder.compile()


def run_agents(
    threat: str,
    severity: str,
    affected: int,
    signal_loss: int,
    health_loss: int,
    systems: list
):

    state = {
        "threat": threat,
        "severity": severity,

        "affected": affected,
        "signal_loss": signal_loss,
        "health_loss": health_loss,
        "systems": systems,

        "impact": "",
        "recovery": "",
        "report": ""
    }

    return graph.invoke(state)