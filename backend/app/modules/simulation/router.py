from fastapi import APIRouter, HTTPException

from app.modules.simulation.schemas import (
    SimulationRequest,
    SimulationResponse,
)

from app.modules.simulation.service import SimulationService

from app.database.session import get_db
from sqlalchemy.orm import Session
from fastapi import Depends

router = APIRouter(
    prefix="/simulation",
    tags=["Simulation"]
)


@router.post(
    "/simulate",
    response_model=SimulationResponse
)
def simulate(request: SimulationRequest,db: Session = Depends(get_db)):

    result = SimulationService.simulate(

    db,

    request.threat,

    request.severity

    )

    if not result:

        raise HTTPException(

            status_code=404,

            detail="Threat not supported"

        )

    return result