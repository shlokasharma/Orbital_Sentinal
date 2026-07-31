from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database.base import Base


class SatelliteStatus(Base):
    __tablename__ = "satellite_status"

    id = Column(Integer, primary_key=True)

    satellite_id = Column(
        Integer,
        ForeignKey("satellites.id"),
        unique=True,
        nullable=False
    )

    battery = Column(Float, nullable=False)

    fuel = Column(Float, nullable=False)

    radiation = Column(Float, nullable=False)

    signal_strength = Column(Float, nullable=False)

    health_score = Column(Float, nullable=False)

    status = Column(String, nullable=False)

    updated_at = Column(
        DateTime,
        server_default=func.now(),
        onupdate=func.now()
    )

    satellite = relationship(
        "Satellite",
        back_populates="status"
    )