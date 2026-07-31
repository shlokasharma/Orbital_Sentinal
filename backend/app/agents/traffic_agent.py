from langchain_core.messages import HumanMessage

from app.agents.llm import llm
from app.agents.state import MissionState
from app.agents.json_parser import parse_json


def traffic_agent(state: MissionState):

    prompt = f"""
You are an orbital traffic analysis AI.

Threat:
{state["threat"]}

Affected Satellites:
{state["affected"]}

Affected Systems:
{state["systems"]}

Return ONLY valid JSON.

{{
    "orbit":"LEO",
    "collision_risk":"High",
    "traffic_density":"Very High",
    "estimated_close_approaches":34,
    "recommendation":"Delay non-essential maneuvers and prioritize collision avoidance."
}}
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    state["traffic"] = parse_json(response.content)

    return state