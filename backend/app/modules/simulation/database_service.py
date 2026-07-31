from sqlalchemy.orm import Session

from app.modules.satellite.models import Satellite
from app.modules.satellite.status import SatelliteStatus

import random


class DatabaseSimulation:

    @staticmethod
    def get_targets(
        db: Session,
        threat: str
    ):

        threat = threat.lower()

        if threat == "solar_storm":

            satellites = (
                db.query(Satellite)
                .filter(
                    Satellite.orbit_class == "GEO"
                )
                .all()
            )

        elif threat == "space_debris":

            satellites = (
                db.query(Satellite)
                .filter(
                    Satellite.orbit_class == "LEO"
                )
                .all()
            )

        else:

            satellites = db.query(Satellite).all()

        return satellites

    @staticmethod
    def damage_satellites(
        db: Session,
        satellites,
        severity: str
    ):

        severity = severity.lower()

        multiplier = {
            "low": 0.5,
            "medium": 0.8,
            "high": 1.0,
            "critical": 1.3
        }.get(severity, 1)

        affected = 0

        total_signal_loss = 0
        total_health_loss = 0

        for sat in satellites:

            status = (
                db.query(SatelliteStatus)
                .filter(
                    SatelliteStatus.satellite_id == sat.id
                )
                .first()
            )

            if status is None:
                continue

            signal_loss = random.uniform(10, 30) * multiplier
            radiation_gain = random.uniform(15, 40) * multiplier
            health_loss = random.uniform(5, 20) * multiplier

            status.signal_strength = max(
                0,
                status.signal_strength - signal_loss
            )

            status.radiation = min(
                100,
                status.radiation + radiation_gain
            )

            status.health_score = max(
                0,
                status.health_score - health_loss
            )

            if status.health_score < 40:
                status.status = "CRITICAL"

            elif status.health_score < 70:
                status.status = "WARNING"

            else:
                status.status = "ACTIVE"

            affected += 1

            total_signal_loss += signal_loss
            total_health_loss += health_loss

        db.commit()

        return {

            "affected": affected,

            "avg_signal_loss":
                round(
                    total_signal_loss / max(affected, 1),
                    2
                ),

            "avg_health_loss":
                round(
                    total_health_loss / max(affected, 1),
                    2
                )
        }