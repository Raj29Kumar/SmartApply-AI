from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "SmartApply AI API"
    app_env: str = "development"
    api_port: int = 8000
    frontend_origin: str = "http://localhost:3000"
    session_secret: str = "local-development-secret-change-before-deploy-123456"
    database_url: str = "mysql+pymysql://smartapply:local-development-only@127.0.0.1:3306/smartapply"
    private_storage_dir: str = "./private-resumes"
    ai_enabled: bool = False

    model_config = SettingsConfigDict(env_file=Path(__file__).resolve().parents[3] / ".env", env_file_encoding="utf-8", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
