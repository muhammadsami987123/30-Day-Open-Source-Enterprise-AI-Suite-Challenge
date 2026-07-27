"""API routes: chat streaming and image upload validation."""
from __future__ import annotations

from fastapi import APIRouter, File, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from app.services.openai_client import stream_chat
from app.services.upload_validator import UploadValidationError, validate_image

router = APIRouter()


class Message(BaseModel):
    role: str = Field(..., description="'user' or 'assistant'")
    content: str


class ChatRequest(BaseModel):
    messages: list[Message] = Field(..., min_length=1)


@router.post("/chat")
async def chat(payload: ChatRequest) -> StreamingResponse:
    """Stream an assistant reply as Server-Sent-Events-style text chunks."""
    history = [m.model_dump() for m in payload.messages]

    async def event_stream():
        try:
            async for token in stream_chat(history):
                yield token
        except RuntimeError as exc:  # e.g. missing API key
            yield f"\n[error] {exc}"

    return StreamingResponse(event_stream(), media_type="text/plain; charset=utf-8")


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

    return {
        "ok": True,
        "filename": file.filename,
        "content_type": file.content_type,
        "size_bytes": len(contents),
    }
