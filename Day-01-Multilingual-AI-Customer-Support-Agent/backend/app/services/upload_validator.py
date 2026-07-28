"""Image upload validation: PNG/JPG/JPEG only, strictly under 2 MB."""
from __future__ import annotations

import base64
import binascii
import os
import re

from app.core.config import get_settings

_DATA_URL_RE = re.compile(r"^data:(?P<mime>[\w.+-]+/[\w.+-]+);base64,(?P<payload>[A-Za-z0-9+/=\s]+)$")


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


def validate_image_data_url(data_url: str) -> None:
    """Validate a base64 image data URL sent inline with a chat message."""
    settings = get_settings()

    match = _DATA_URL_RE.match(data_url.strip())
    if not match:
        raise UploadValidationError("Attachment must be a base64 image data URL.")

    mime = match.group("mime").lower()
    if mime not in settings.allowed_image_types:
        raise UploadValidationError(
            f"Unsupported image type '{mime}'. Only image/png and image/jpeg are allowed."
        )

    try:
        decoded = base64.b64decode(match.group("payload"), validate=True)
    except (binascii.Error, ValueError) as exc:
        raise UploadValidationError("Attachment is not valid base64 data.") from exc

    if not decoded:
        raise UploadValidationError("Empty image attachment.")

    if len(decoded) > settings.max_upload_bytes:
        mb = settings.max_upload_bytes / (1024 * 1024)
        raise UploadValidationError(f"Image too large. Maximum size is {mb:.0f} MB.")
