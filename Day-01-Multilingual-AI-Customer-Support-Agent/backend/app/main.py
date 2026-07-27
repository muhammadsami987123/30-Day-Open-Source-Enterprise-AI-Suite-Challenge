"""FastAPI application entrypoint for the Multilingual AI Customer Support Agent."""
from __future__ import annotations

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

from app.api.routes import router  # noqa: E402  (import after load_dotenv)
from app.core.config import get_settings  # noqa: E402

settings = get_settings()

app = FastAPI(
    title="Multilingual AI Customer Support Agent",
    description="E-commerce customer support agent powered by OpenAI gpt-4o.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")


@app.get("/health")
async def health() -> dict:
    return {"status": "ok", "model": settings.openai_model}
