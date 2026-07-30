from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.session import get_db

from app.modules.satellite.schemas import (
    SatelliteCreate,
    SatelliteResponse,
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