from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "Cyber Vigilance System (CVS)"
    API_V1_STR: str = "/api/v1"
    
    # CORS
    BACKEND_CORS_ORIGINS: List[str] = ["*"]
    
    # DATABASE
    DATABASE_URL: str = "postgresql://user:password@localhost/cvs"
    
    # REDIS
    REDIS_URL: str = "redis://localhost:6379"
    
    SECRET_KEY: str = "super-secret-key-change-me-in-production"

    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings()
