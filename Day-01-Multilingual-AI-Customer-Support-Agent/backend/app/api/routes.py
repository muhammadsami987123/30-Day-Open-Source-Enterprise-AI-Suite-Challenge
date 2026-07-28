"""API routes: chat streaming and image upload validation."""
from __future__ import annotations

import base64
from typing import Literal

from fastapi import APIRouter, File, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from app.services.openai_client import stream_chat
from app.services.upload_validator import (
    UploadValidationError,
    validate_image,
    validate_image_data_url,
)

router = APIRouter()

MAX_HISTORY_MESSAGES = 40
MAX_MESSAGE_CHARS = 8000


class Message(BaseModel):
    # Only 'user'/'assistant' — accepting 'system' would let a client overwrite
    # the e-commerce guardrails in the system prompt.
    role: Literal["user", "assistant"]
    content: str = Field(..., max_length=MAX_MESSAGE_CHARS)
    images: list[str] = Field(default_factory=list, max_length=4)


class ChatRequest(BaseModel):
    messages: list[Message] = Field(..., min_length=1, max_length=MAX_HISTORY_MESSAGES)


def _to_openai_message(message: Message) -> dict:
    """Convert a request message into OpenAI chat format, inlining any images."""
    if not message.images:
        return {"role": message.role, "content": message.content}

    parts: list[dict] = [{"type": "text", "text": message.content}]
    for data_url in message.images:
        parts.append({"type": "image_url", "image_url": {"url": data_url}})
    return {"role": message.role, "content": parts}


@router.post("/chat")
async def chat(payload: ChatRequest) -> StreamingResponse:
    """Stream an assistant reply as plain-text chunks."""
    for message in payload.messages:
        for data_url in message.images:
            try:
                validate_image_data_url(data_url)
            except UploadValidationError as exc:
                raise HTTPException(status_code=400, detail=str(exc)) from exc

    history = [_to_openai_message(m) for m in payload.messages]

    async def event_stream():
        try:
            async for token in stream_chat(history):
                yield token
        except Exception as exc:  # surface upstream failures inside the stream
            yield f"\n[error] {exc}"

    return StreamingResponse(
        event_stream(),
        media_type="text/plain; charset=utf-8",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@router.post("/upload")
async def upload(file: UploadFile = File(...)) -> dict:
    """Validate an image upload (.png/.jpg/.jpeg, <= 2 MB)."""
    contents = await file.read()
    try:
        validate_image(
            filename=file.filename or "",
            content_type=file.content_type or "",
            size_bytes=len(contents),
        )
    except UploadValidationError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    encoded = base64.b64encode(contents).decode("ascii")
    return {
        "ok": True,
        "filename": file.filename,
        "content_type": file.content_type,
        "size_bytes": len(contents),
        "data_url": f"data:{file.content_type};base64,{encoded}",
    }
