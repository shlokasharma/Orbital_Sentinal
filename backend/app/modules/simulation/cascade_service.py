from app.modules.simulation.cascade import CASCADE_MAP


class CascadeService:

    @staticmethod
    def predict(threat: str):

        return CASCADE_MAP.get(threat.lower(), [])