from app.database.base import Base
from app.database.session import engine

# Import every model here
from app.modules.satellite.models import Satellite


def init_db():
    Base.metadata.create_all(bind=engine)