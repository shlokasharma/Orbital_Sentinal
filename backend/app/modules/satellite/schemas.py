from typing import Optional

from pydantic import BaseModel


class SatelliteBase(BaseModel):
    # API-facing names. These map to ORM columns in the service layer
    # (name -> satellite_name, orbit -> orbit_class).
    name: str
    country: Optional[str] = None
    orbit: Optional[str] = None
    purpose: Optional[str] = None


class SatelliteCreate(SatelliteBase):
    pass


class SatelliteResponse(SatelliteBase):
    id: int

    # Health telemetry lives on the related SatelliteStatus row, which may not
    # exist yet for a freshly created satellite — hence all optional.
    battery: Optional[float] = None
    fuel: Optional[float] = None
    radiation: Optional[float] = None
    signal_strength: Optional[float] = None
    health_score: Optional[float] = None
    status: Optional[str] = None

    model_config = {"from_attributes": True}


class SatelliteListResponse(BaseModel):
    """Paginated envelope for the satellites table view."""

    items: list[SatelliteResponse]
    total: int
    limit: int
    offset: int


class SatelliteStats(BaseModel):
    """Aggregate counts for dashboard cards — cheap SQL, no row shipping."""

    total: int
    by_status: dict[str, int]
    healthy: int
