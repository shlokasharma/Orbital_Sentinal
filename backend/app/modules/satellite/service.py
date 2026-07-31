from sqlalchemy import func
from sqlalchemy.orm import Session

from app.modules.satellite.models import Satellite
from app.modules.satellite.status import SatelliteStatus
from app.modules.satellite.schemas import SatelliteCreate, SatelliteResponse


def to_response(satellite: Satellite) -> SatelliteResponse:
    """Compose the API response from the Satellite ORM row and its optional
    related SatelliteStatus. Bridges the naming gap between the DB columns
    (satellite_name, orbit_class, ...) and the API contract (name, orbit, ...).
    """
    status = satellite.status

    return SatelliteResponse(
        id=satellite.id,
        name=satellite.satellite_name,
        country=satellite.country,
        orbit=satellite.orbit_class,
        purpose=satellite.purpose,
        battery=status.battery if status else None,
        fuel=status.fuel if status else None,
        radiation=status.radiation if status else None,
        signal_strength=status.signal_strength if status else None,
        health_score=status.health_score if status else None,
        status=status.status if status else None,
    )


def get_all_satellites(db: Session) -> list[SatelliteResponse]:
    satellites = db.query(Satellite).all()
    return [to_response(s) for s in satellites]


def get_satellites_paginated(db: Session, limit: int, offset: int) -> dict:
    """Return a page of satellites plus the total count for the table view."""
    total = db.query(Satellite).count()

    satellites = (
        db.query(Satellite)
        .order_by(Satellite.id)
        .offset(offset)
        .limit(limit)
        .all()
    )

    return {
        "items": [to_response(s) for s in satellites],
        "total": total,
        "limit": limit,
        "offset": offset,
    }


# The seed script classifies health as ACTIVE / WARNING / CRITICAL / FAILED.
# "Healthy" = anything not degraded (ACTIVE), matching the dashboard's intent.
_HEALTHY_STATUS = "ACTIVE"


def get_satellite_stats(db: Session) -> dict:
    """Aggregate status counts without shipping every row (cheap GROUP BY)."""
    total = db.query(Satellite).count()

    rows = (
        db.query(SatelliteStatus.status, func.count(SatelliteStatus.id))
        .group_by(SatelliteStatus.status)
        .all()
    )

    by_status = {status: count for status, count in rows}
    healthy = by_status.get(_HEALTHY_STATUS, 0)

    return {
        "total": total,
        "by_status": by_status,
        "healthy": healthy,
    }


def _get_satellite_orm(db: Session, satellite_id: int) -> Satellite | None:
    return (
        db.query(Satellite)
        .filter(Satellite.id == satellite_id)
        .first()
    )


def get_satellite(db: Session, satellite_id: int) -> SatelliteResponse | None:
    satellite = _get_satellite_orm(db, satellite_id)

    if satellite is None:
        return None

    return to_response(satellite)


def create_satellite(
    db: Session,
    satellite: SatelliteCreate
) -> SatelliteResponse:
    # Map the API field names onto the ORM columns.
    db_satellite = Satellite(
        satellite_name=satellite.name,
        country=satellite.country,
        orbit_class=satellite.orbit,
        purpose=satellite.purpose,
    )

    db.add(db_satellite)
    db.commit()
    db.refresh(db_satellite)

    return to_response(db_satellite)


def delete_satellite(
    db: Session,
    satellite_id: int
):
    satellite = _get_satellite_orm(db, satellite_id)

    if satellite:
        db.delete(satellite)
        db.commit()

    return satellite


def get_top_satellites_by_health(db: Session, limit: int = 5) -> list[dict]:
    """
    Top N satellites ordered by health_score descending.
    Powers the Analytics "Satellite Health" bar chart.
    """
    satellites = (
        db.query(Satellite)
        .join(SatelliteStatus)
        .filter(SatelliteStatus.health_score.isnot(None))
        .order_by(SatelliteStatus.health_score.desc())
        .limit(limit)
        .all()
    )

    return [
        {"satellite": s.satellite_name, "health": round(s.status.health_score, 1)}
        for s in satellites
    ]


def get_risk_distribution(db: Session) -> list[dict]:
    """
    Mission risk distribution from satellite status aggregation.
    Powers the Analytics "Mission Risk Distribution" pie chart.

    Mapping:
      - CRITICAL status → "Critical" risk
      - FAILED status → "Critical" risk
      - WARNING status → "High" risk
      - ACTIVE status + health < 70 → "Medium" risk
      - ACTIVE status + health >= 70 → "Low" risk
    """
    rows = (
        db.query(SatelliteStatus.status, SatelliteStatus.health_score)
        .all()
    )

    risk_counts = {"Critical": 0, "High": 0, "Medium": 0, "Low": 0}

    for status_val, health in rows:
        if status_val in ("CRITICAL", "FAILED"):
            risk_counts["Critical"] += 1
        elif status_val == "WARNING":
            risk_counts["High"] += 1
        elif status_val == "ACTIVE":
            if health and health < 70:
                risk_counts["Medium"] += 1
            else:
                risk_counts["Low"] += 1

    return [
        {"name": name, "value": count}
        for name, count in risk_counts.items()
    ]
