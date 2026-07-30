from sqlalchemy.orm import Session

from app.modules.simulation.database_service import DatabaseSimulation
from app.modules.simulation.constants import SIMULATIONS
from app.agents.supervisor import run_agents


class SimulationService:

    @staticmethod
    def simulate(
        db: Session,
        threat: str,
        severity: str
    ):

        threat = threat.lower()

        if threat not in SIMULATIONS:
            return None

        targets = DatabaseSimulation.get_targets(
            db,
            threat
        )

        stats = DatabaseSimulation.damage_satellites(
            db,
            targets,
            severity
        )

        data = SIMULATIONS[threat]


        ai_result = run_agents(
            threat,
            severity,
            stats["affected"],
            int(stats["avg_signal_loss"]),
            int(stats["avg_health_loss"]),
            data["systems"]
        )

        return {

            "threat": threat,

            "severity": severity,

            "risk_score": data["risk"],

            "affected_satellites": stats["affected"],

            "communication_loss": int(
                stats["avg_signal_loss"]
            ),

            "gps_accuracy_loss": int(
                stats["avg_health_loss"]
            ),

            "estimated_recovery_hours": data["recovery"],

            "affected_systems": data["systems"],

            "recommendation": data["recommendation"],

            "cascade_effects": ai_result["cascade"],

            "oracle_scenarios": ai_result["oracle"],

            "earth_impact": ai_result["earth"],

            "timeline": [

                {
                    "minute": 0,
                    "event": "Threat detected"
                },

                {
                    "minute": 5,
                    "event": f"{stats['affected']} satellites impacted"
                },

                {
                    "minute": 15,
                    "event": "Status database updated"
                },

                {
                    "minute": 30,
                    "event": "Recovery recommendations generated"
                }

            ],

            "ai_analysis": {

                "threat": ai_result["threat"],

                "severity": ai_result["severity"],

                "impact": ai_result["impact"],

                "explanation": ai_result["explanation"],

                "advisor": ai_result["advisor"],

                "recovery": ai_result["recovery"],

                "traffic_analysis": ai_result["traffic"],

                "report": ai_result["report"]

            }

        }