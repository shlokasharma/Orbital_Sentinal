from pydantic import BaseModel


class SatelliteBase(BaseModel):
    name: str
    country: str
    orbit: str
    purpose: str


class SatelliteCreate(SatelliteBase):
    pass


class SatelliteResponse(SatelliteBase):
    id: int

    battery: float
    fuel: float
    radiation: float
    signal_strength: float

    health_score: float

    latitude: float
    longitude: float
    altitude: float

    velocity: float

    status: str

    class Config:
        from_attributes = True