from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    ANTHROPIC_API_KEY: str = ""
    DATABASE_URL: str = "sqlite:///./leetcode_analyzer.db"
    REDIS_URL: str = ""           # optional, for caching LeetCode API responses
    CACHE_TTL_SECONDS: int = 3600  # 1 hour cache for LeetCode data
    DEBUG: bool = False

    class Config:
        env_file = ".env"
        extra = "ignore"


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
