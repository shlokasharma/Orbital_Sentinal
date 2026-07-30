from sqlalchemy.orm import Session

from app.modules.satellite.models import Satellite
from app.modules.satellite.schemas import SatelliteCreate


def get_all_satellites(db: Session):
    return db.query(Satellite).all()


def get_satellite(db: Session, satellite_id: int):
    return (
        db.query(Satellite)
        .filter(Satellite.id == satellite_id)
        .first()
    )


def create_satellite(
    db: Session,
    satellite: SatelliteCreate
):
    db_satellite = Satellite(**satellite.model_dump())

    db.add(db_satellite)

    db.commit()

    db.refresh(db_satellite)

    return db_satellite


def delete_satellite(
    db: Session,
    satellite_id: int
):
    satellite = get_satellite(db, satellite_id)

    if satellite:
        db.delete(satellite)
        db.commit()

    return satellite