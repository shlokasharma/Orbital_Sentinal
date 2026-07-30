from langchain_core.messages import HumanMessage

from app.agents.llm import llm
from app.agents.state import MissionState
import json


def cascade_agent(state: MissionState):

    prompt = f"""
You are an orbital risk propagation AI.

Predict cascading failures caused by this satellite event.

Threat:
{state["threat"]}

Severity:
{state["severity"]}

Affected Satellites:
{state["affected"]}

Signal Loss:
{state["signal_loss"]}%

Health Loss:
{state["health_loss"]}%

Critical Systems:
{", ".join(state["systems"])}

Return ONLY valid JSON.

Example:

[
  {{
    "level":1,
    "event":"GPS positioning degraded",
    "severity":"High"
  }},
  {{
    "level":2,
    "event":"Communication latency increased",
    "severity":"High"
  }}
]

Return between 4 and 6 cascading events.
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    try:
        state["cascade"] = json.loads(response.content)

    except Exception:
        state["cascade"] = []

    return state