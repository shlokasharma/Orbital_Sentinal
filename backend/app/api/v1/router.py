from fastapi import APIRouter

from app.modules.satellite.router import router as satellite_router
from app.modules.health.router import router as health_router
from app.modules.simulation.router import router as simulation_router

api_router = APIRouter()

api_router.include_router(
    health_router,
    prefix="/health"
)

api_router.include_router(
    satellite_router
)

api_router.include_router(
    simulation_router
)