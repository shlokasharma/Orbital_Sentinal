from app.database.base import Base
from app.database.session import engine

# Import all models
from app.modules.satellite.models import Satellite
from app.modules.satellite.status import SatelliteStatus


def init_db():
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    init_db()