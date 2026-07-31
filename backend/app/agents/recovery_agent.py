from app.agents.state import MissionState


def recovery_agent(state: MissionState):

    steps = []

    if state["signal_loss"] > 15:
        steps.append(
            "Switch communication to backup satellites."
        )

    if state["health_loss"] > 10:
        steps.append(
            "Prioritize healthy satellites."
        )

    if state["affected"] > 500:
        steps.append(
            "Declare mission emergency."
        )

    steps.append(
        "Continue orbital monitoring."
    )

    state["recovery"] = "\n".join(steps)

    return state