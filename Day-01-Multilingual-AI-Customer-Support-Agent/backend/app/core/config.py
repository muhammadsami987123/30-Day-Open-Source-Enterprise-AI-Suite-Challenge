"""Application configuration loaded from environment variables."""
from __future__ import annotations

import os
from functools import lru_cache


class Settings:
    """Runtime settings sourced from environment variables."""

    def __init__(self) -> None:
        self.openai_api_key: str = os.getenv("OPENAI_API_KEY", "")
        self.openai_model: str = os.getenv("OPENAI_MODEL", "gpt-4o")
        self.allowed_origins: list[str] = [
            origin.strip()
            for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
            if origin.strip()
        ]
        # Optional web-search provider (Tavily). If absent, the tool degrades gracefully.
        self.tavily_api_key: str = os.getenv("TAVILY_API_KEY", "")

        # Upload constraints
        self.max_upload_bytes: int = 2 * 1024 * 1024  # 2 MB
        self.allowed_image_types: set[str] = {"image/png", "image/jpeg"}
        self.allowed_image_exts: set[str] = {".png", ".jpg", ".jpeg"}


@lru_cache
def get_settings() -> Settings:
    return Settings()
