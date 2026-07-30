from app.agents.state import MissionState


def report_agent(state: MissionState):

    state["report"] = f"""
========== ORBITAL SENTINEL ==========

Threat:
{state['threat']}

Severity:
{state['severity']}

Impact Analysis

{state['impact']}

Recovery Plan

{state['recovery']}

Mission Status:
READY FOR OPERATOR REVIEW
"""

    return state