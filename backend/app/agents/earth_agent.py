import json

from langchain_core.messages import HumanMessage

from app.agents.llm import llm
from app.agents.state import MissionState
from app.agents.json_parser import parse_json

def earth_agent(state: MissionState):

    prompt = f"""
You are an Earth impact prediction AI.

Threat:
{state["threat"]}

Severity:
{state["severity"]}

Affected Satellites:
{state["affected"]}

Affected Systems:
{", ".join(state["systems"])}

Predict the consequences on Earth.

Return ONLY valid JSON.

{{
    "regions":[
        "...",
        "...",
        "..."
    ],
    "services":[
        "...",
        "...",
        "..."
    ],
    "estimated_people_affected":123456789,
    "economic_loss_billion_usd":4.7,
    "risk_level":"Critical"
}}
"""

    response = llm.invoke(
    [HumanMessage(content=prompt)]
    )

    print("\n===== EARTH AGENT RESPONSE =====")
    print(response.content)
    print("===============================\n")

    try:
        state["earth"] = parse_json(response.content)
    except Exception as e:
        print("Earth Agent Error:", e)
        state["earth"] = {}

    return state
