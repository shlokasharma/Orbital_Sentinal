from langchain_core.messages import HumanMessage

from app.agents.llm import llm
from app.agents.state import MissionState


def explain_agent(state: MissionState):

    prompt = f"""
You are an Explainable AI system.

Explain why the following threat received its risk assessment.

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

Return ONLY plain text.

Keep it under 120 words.
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    state["explanation"] = response.content

    return state