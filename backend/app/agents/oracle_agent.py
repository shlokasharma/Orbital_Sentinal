import json

from langchain_core.messages import HumanMessage

from app.agents.llm import llm
from app.agents.state import MissionState


def oracle_agent(state: MissionState):

    prompt = f"""
You are an orbital mission planner.

Threat:
{state["threat"]}

Severity:
{state["severity"]}

Affected Satellites:
{state["affected"]}

Signal Loss:
{state["signal_loss"]}

Health Loss:
{state["health_loss"]}

Generate exactly THREE recovery scenarios.

Return ONLY valid JSON.

[
    {{
        "scenario":"Deploy Backup Satellites",
        "risk":45,
        "recovery_hours":5,
        "success_probability":"91%"
    }},
    {{
        "scenario":"Redistribute Communication Load",
        "risk":57,
        "recovery_hours":7,
        "success_probability":"83%"
    }},
    {{
        "scenario":"Minimal Intervention",
        "risk":81,
        "recovery_hours":18,
        "success_probability":"48%"
    }}
]
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    try:
        state["oracle"] = json.loads(response.content)
    except:
        state["oracle"] = []

    return state