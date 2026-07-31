from pydantic import AliasChoices, Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Orbital Sentinel API"
    APP_VERSION: str = "1.0.0"

    HOST: str = "0.0.0.0"
    PORT: int = 8000

    DEBUG: bool = True

    DATABASE_URL: str = ""

    # The .env file uses the key `SECRET`; accept both `SECRET_KEY` and `SECRET`
    # so the pythonic setting name works without editing the env file.
    SECRET_KEY: str = Field(
        default="",
        validation_alias=AliasChoices("SECRET_KEY", "SECRET"),
    )

    GROQ_API_KEY: str = ""
    GEMINI_API_KEY: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
        populate_by_name=True,
    )

    @model_validator(mode="after")
    def _normalize_database_url(self):
        """Target the installed driver (psycopg v3).

        SQLAlchemy maps a bare ``postgresql://`` URL to psycopg2, but this
        project pins ``psycopg[binary]`` (v3). Rewrite the scheme to
        ``postgresql+psycopg://`` when no driver is specified, leaving any
        explicit ``+driver`` untouched.
        """
        url = self.DATABASE_URL
        if url.startswith("postgresql://"):
            self.DATABASE_URL = url.replace(
                "postgresql://", "postgresql+psycopg://", 1
            )
        elif url.startswith("postgres://"):
            self.DATABASE_URL = url.replace(
                "postgres://", "postgresql+psycopg://", 1
            )
        return self


settings = Settings()
