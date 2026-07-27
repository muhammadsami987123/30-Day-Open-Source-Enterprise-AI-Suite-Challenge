"""Image upload validation: PNG/JPG/JPEG only, strictly under 2 MB."""
from __future__ import annotations

import os

from app.core.config import get_settings


class UploadValidationError(Exception):
    """Raised when an uploaded file fails validation."""


def validate_image(filename: str, content_type: str, size_bytes: int) -> None:
    """Validate an uploaded image. Raises UploadValidationError on failure."""
    settings = get_settings()

    ext = os.path.splitext(filename or "")[1].lower()
    if ext not in settings.allowed_image_exts:
        raise UploadValidationError(
            f"Unsupported file extension '{ext or 'none'}'. "
            "Only .png, .jpg, .jpeg are allowed."
        )

    if content_type not in settings.allowed_image_types:
        raise UploadValidationError(
            f"Unsupported content type '{content_type}'. "
            "Only image/png and image/jpeg are allowed."
        )

    if size_bytes <= 0:
        raise UploadValidationError("Empty file.")

    if size_bytes > settings.max_upload_bytes:
        mb = settings.max_upload_bytes / (1024 * 1024)
        raise UploadValidationError(f"File too large. Maximum size is {mb:.0f} MB.")
