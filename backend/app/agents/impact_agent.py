from langchain_core.messages import HumanMessage

from app.agents.state import MissionState
from app.agents.llm import llm


def impact_agent(state: MissionState):

    prompt = f"""
You are an AI Space Mission Impact Analyst.

Analyze the following mission event.

Threat:
{state["threat"]}

Severity:
{state["severity"]}

Affected Satellites:
{state["affected"]}

Average Signal Loss:
{state["signal_loss"]}%

Average Health Loss:
{state["health_loss"]}%

Critical Systems:
{", ".join(state["systems"])}

Write a professional impact assessment.

Keep it under 150 words.
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    state["impact"] = response.content

    return state