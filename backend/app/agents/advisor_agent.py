from langchain_core.messages import HumanMessage

from app.agents.llm import llm
from app.agents.state import MissionState


def advisor_agent(state: MissionState):

    prompt = f"""
You are the chief mission advisor.

Threat:
{state["threat"]}

Severity:
{state["severity"]}

Impact:
{state["impact"]}

Cascade:
{state["cascade"]}

Oracle:
{state["oracle"]}

Earth Impact:
{state["earth"]}

Provide a concise operational recommendation.

Return plain text only.
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    state["advisor"] = response.content

    return state