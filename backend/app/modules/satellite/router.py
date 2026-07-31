from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from fastapi import Query

from sqlalchemy.orm import Session

from app.database.session import get_db

from app.modules.satellite.schemas import (
    SatelliteCreate,
    SatelliteResponse,
    SatelliteListResponse,
    SatelliteStats,
)

from app.modules.satellite import service

router = APIRouter(
    prefix="/satellites",
    tags=["Satellites"]
)


@router.get(
    "",
    response_model=list[SatelliteResponse]
)
def get_satellites(
    db: Session = Depends(get_db)
):
    return service.get_all_satellites(db)


# Static paths must be declared before the dynamic /{satellite_id} route so
# "paginated" and "stats" are not captured as an id.
@router.get(
    "/paginated",
    response_model=SatelliteListResponse
)
def get_satellites_paginated(
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db)
):
    return service.get_satellites_paginated(db, limit, offset)


@router.get(
    "/stats",
    response_model=SatelliteStats
)
def get_satellite_stats(
    db: Session = Depends(get_db)
):
    return service.get_satellite_stats(db)


@router.get("/health-top")
def get_health_top(
    limit: int = Query(default=5, ge=1, le=20),
    db: Session = Depends(get_db)
):
    """
    Top N satellites by health score, descending.
    Powers the Analytics page "Satellite Health" bar chart.
    """
    return service.get_top_satellites_by_health(db, limit)


@router.get("/risk-distribution")
def get_risk_distribution(
    db: Session = Depends(get_db)
):
    """
    Mission risk distribution aggregated from satellite status.
    Powers the Analytics page "Mission Risk Distribution" pie chart.
    """
    return service.get_risk_distribution(db)


@router.get(
    "/{satellite_id}",
    response_model=SatelliteResponse
)
def get_satellite(
    satellite_id: int,
    db: Session = Depends(get_db)
):
    satellite = service.get_satellite(
        db,
        satellite_id
    )

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    return satellite


@router.post(
    "",
    response_model=SatelliteResponse
)
def create_satellite(
    satellite: SatelliteCreate,
    db: Session = Depends(get_db)
):
    return service.create_satellite(
        db,
        satellite
    )


@router.delete("/{satellite_id}")
def delete_satellite(
    satellite_id: int,
    db: Session = Depends(get_db)
):
    satellite = service.delete_satellite(
        db,
        satellite_id
    )

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    return {
        "message": "Satellite deleted successfully"
    }