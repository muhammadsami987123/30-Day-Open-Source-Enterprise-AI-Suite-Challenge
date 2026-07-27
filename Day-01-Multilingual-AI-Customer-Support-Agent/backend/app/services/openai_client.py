"""Thin wrapper around the OpenAI SDK with streaming and tool support."""
from __future__ import annotations

import json
from collections.abc import AsyncGenerator

from openai import AsyncOpenAI

from app.core.config import get_settings
from app.core.prompts import SYSTEM_PROMPT
from app.tools.web_search import WEB_SEARCH_TOOL, run_web_search

_client: AsyncOpenAI | None = None


def get_client() -> AsyncOpenAI:
    global _client
    if _client is None:
        settings = get_settings()
        if not settings.openai_api_key:
            raise RuntimeError("OPENAI_API_KEY is not set.")
        _client = AsyncOpenAI(api_key=settings.openai_api_key)
    return _client


def _build_messages(history: list[dict]) -> list[dict]:
    """Prepend the guardrail system prompt to the conversation history."""
    return [{"role": "system", "content": SYSTEM_PROMPT}, *history]


async def stream_chat(history: list[dict]) -> AsyncGenerator[str, None]:
    """Stream assistant tokens. Resolves one round of `web_search` tool calls."""
    settings = get_settings()
    client = get_client()
    messages = _build_messages(history)

    # First pass: allow the model to request a tool call (non-streamed so we can
    # inspect tool_calls cleanly), then stream the final answer.
    first = await client.chat.completions.create(
        model=settings.openai_model,
        messages=messages,
        tools=[WEB_SEARCH_TOOL],
        tool_choice="auto",
    )
    choice = first.choices[0]

    if choice.message.tool_calls:
        messages.append(choice.message.model_dump(exclude_none=True))
        for call in choice.message.tool_calls:
            if call.function.name == "web_search":
                try:
                    args = json.loads(call.function.arguments or "{}")
                except json.JSONDecodeError:
                    args = {}
                result = await run_web_search(args.get("query", ""))
            else:
                result = f"Unknown tool: {call.function.name}"
            messages.append(
                {
                    "role": "tool",
                    "tool_call_id": call.id,
                    "content": result,
                }
            )

    # Final pass: stream the answer to the client.
    stream = await client.chat.completions.create(
        model=settings.openai_model,
        messages=messages,
        stream=True,
    )
    async for chunk in stream:
        delta = chunk.choices[0].delta.content
        if delta:
            yield delta
