from langgraph.graph import StateGraph, END

from app.agents.state import MissionState
from app.agents.impact_agent import impact_agent
from app.agents.cascade_agent import cascade_agent
from app.agents.explain_agent import explain_agent
from app.agents.recovery_agent import recovery_agent
from app.agents.report_agent import report_agent
from app.agents.oracle_agent import oracle_agent
from app.agents.earth_agent import earth_agent
from app.agents.advisor_agent import advisor_agent
from app.agents.traffic_agent import traffic_agent


builder = StateGraph(MissionState)

# Register Agents
builder.add_node("impact", impact_agent)
builder.add_node("cascade", cascade_agent)
builder.add_node("explain", explain_agent)
builder.add_node("recovery", recovery_agent)
builder.add_node("report", report_agent)
builder.add_node("oracle", oracle_agent)
builder.add_node("earth", earth_agent)
builder.add_node("advisor", advisor_agent)
builder.add_node("traffic", traffic_agent)

# Entry Point
builder.set_entry_point("impact")

# Workflow
builder.add_edge("impact", "cascade")
builder.add_edge("cascade", "oracle")
builder.add_edge("oracle", "earth")
builder.add_edge("earth", "traffic")
builder.add_edge("traffic", "advisor")
builder.add_edge("advisor", "explain")
builder.add_edge("explain", "recovery")
builder.add_edge("recovery", "report")
builder.add_edge("report", END)

graph = builder.compile()


def run_agents(
    threat: str,
    severity: str,
    affected: int,
    signal_loss: int,
    health_loss: int,
    systems: list,
):

    state = {
        "threat": threat,
        "severity": severity,

        "affected": affected,
        "signal_loss": signal_loss,
        "health_loss": health_loss,
        "systems": systems,

        "impact": "",
        "cascade": [],        # NEW
        "oracle": [],   
        "earth": {},
        "traffic": {},
        "explanation": "",
        "recovery": "",
        "report": ""

    }

    return graph.invoke(state)