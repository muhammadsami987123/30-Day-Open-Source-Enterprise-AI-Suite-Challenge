"""Application configuration loaded from environment variables."""
from __future__ import annotations

import os
import secrets
import warnings
from pathlib import Path
from functools import lru_cache

BASE_DIR = Path(__file__).resolve().parent.parent


class Settings:
    """Runtime settings sourced from environment variables."""

    def __init__(self) -> None:
        self.openai_api_key: str = os.getenv("OPENAI_API_KEY", "")
        self.openai_model: str = os.getenv("OPENAI_MODEL", "gpt-4o")
        self.jwt_secret: str = os.getenv("JWT_SECRET") or os.getenv("AUTH_SECRET") or ""
        self.jwt_algorithm: str = os.getenv("JWT_ALGORITHM", "HS256")
        self.access_token_expire_minutes: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))
        self.allowed_origins: list[str] = [
            origin.strip()
            for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
            if origin.strip()
        ]
        # Optional web-search provider (Tavily). If absent, the tool degrades gracefully.
        self.tavily_api_key: str = os.getenv("TAVILY_API_KEY", "")

        if not self.jwt_secret:
            # A random per-process secret keeps dev working but invalidates tokens on
            # restart, so the misconfiguration surfaces instead of shipping to prod.
            self.jwt_secret = secrets.token_urlsafe(32)
            warnings.warn(
                "JWT_SECRET is not set; generated an ephemeral secret. "
                "Sessions will not survive a restart. Set JWT_SECRET in your .env.",
                RuntimeWarning,
                stacklevel=2,
            )

        # Upload constraints
        self.max_upload_bytes: int = 2 * 1024 * 1024  # 2 MB
        self.allowed_image_types: set[str] = {"image/png", "image/jpeg"}
        self.allowed_image_exts: set[str] = {".png", ".jpg", ".jpeg"}


@lru_cache
def get_settings() -> Settings:
    return Settings()
