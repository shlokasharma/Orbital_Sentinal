from sqlalchemy import Column, Integer, String, Float, Date, Text
from sqlalchemy.orm import relationship
from app.database.base import Base


class Satellite(Base):
    __tablename__ = "satellites"

    id = Column(Integer, primary_key=True, index=True)

    satellite_name = Column(String, nullable=False)
    official_name = Column(String)

    un_registry_country = Column(String)
    country = Column(String)

    operator = Column(String)

    users = Column(String)

    purpose = Column(String)
    detailed_purpose = Column(Text)

    orbit_class = Column(String)
    orbit_type = Column(String)

    longitude_geo = Column(Float)

    perigee_km = Column(Float)
    apogee_km = Column(Float)

    eccentricity = Column(Float)
    inclination_deg = Column(Float)
    orbital_period_min = Column(Float)

    launch_mass_kg = Column(Float)
    dry_mass_kg = Column(Float)

    power_watts = Column(Float)

    launch_date = Column(Date)
    expected_lifetime = Column(Float)

    contractor = Column(String)
    contractor_country = Column(String)

    launch_site = Column(String)
    launch_vehicle = Column(String)

    cospar_number = Column(String)
    norad_number = Column(Integer)

    comments = Column(Text)

    status = relationship(
    "SatelliteStatus",
    back_populates="satellite",
    uselist=False,
    cascade="all, delete-orphan"
    )