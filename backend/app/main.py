from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router
from app.api.routes.knowledge import router as knowledge_router
from app.core.config import settings
from app.core.logger import logger
from app.database.init_db import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 Orbital Sentinel API Starting...")
    init_db()
    logger.info("✅ Database Initialized.")
    yield
    logger.info("🛑 Orbital Sentinel API Shutting Down...")


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    debug=settings.DEBUG,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Existing API routes
app.include_router(
    api_router,
    prefix="/api/v1"
)

# Knowledge Base (RAG) routes
app.include_router(
    knowledge_router,
    prefix="/api/v1/knowledge",
    tags=["Knowledge Base"]
)


@app.get("/", tags=["Root"])
async def root():
    return {
        "message": "🚀 Welcome to Orbital Sentinel API",
        "version": settings.APP_VERSION,
        "docs": "/docs",
    }