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


def _accumulate_tool_calls(deltas, buffer: dict[int, dict]) -> None:
    """Merge streamed tool_call fragments into `buffer`, keyed by index."""
    for delta in deltas:
        entry = buffer.setdefault(
            delta.index, {"id": "", "name": "", "arguments": ""}
        )
        if delta.id:
            entry["id"] = delta.id
        if delta.function and delta.function.name:
            entry["name"] = delta.function.name
        if delta.function and delta.function.arguments:
            entry["arguments"] += delta.function.arguments


async def _run_tool(name: str, raw_arguments: str) -> str:
    if name != "web_search":
        return f"Unknown tool: {name}"
    try:
        args = json.loads(raw_arguments or "{}")
    except json.JSONDecodeError:
        args = {}
    return await run_web_search(args.get("query", ""))


async def stream_chat(history: list[dict]) -> AsyncGenerator[str, None]:
    """Stream assistant tokens, resolving one round of `web_search` tool calls.

    The first pass streams too: if the model answers directly the tokens reach
    the client immediately, so only an actual tool call costs a second request.
    """
    settings = get_settings()
    client = get_client()
    messages = _build_messages(history)

    tool_calls: dict[int, dict] = {}
    stream = await client.chat.completions.create(
        model=settings.openai_model,
        messages=messages,
        tools=[WEB_SEARCH_TOOL],
        tool_choice="auto",
        stream=True,
    )
    async for chunk in stream:
        if not chunk.choices:
            continue
        delta = chunk.choices[0].delta
        if delta.tool_calls:
            _accumulate_tool_calls(delta.tool_calls, tool_calls)
        elif delta.content:
            yield delta.content

    if not tool_calls:
        return

    ordered = [tool_calls[i] for i in sorted(tool_calls)]
    messages.append(
        {
            "role": "assistant",
            "tool_calls": [
                {
                    "id": call["id"],
                    "type": "function",
                    "function": {
                        "name": call["name"],
                        "arguments": call["arguments"] or "{}",
                    },
                }
                for call in ordered
            ],
        }
    )
    for call in ordered:
        messages.append(
            {
                "role": "tool",
                "tool_call_id": call["id"],
                "content": await _run_tool(call["name"], call["arguments"]),
            }
        )

    followup = await client.chat.completions.create(
        model=settings.openai_model,
        messages=messages,
        stream=True,
    )
    async for chunk in followup:
        if not chunk.choices:
            continue
        if chunk.choices[0].delta.content:
            yield chunk.choices[0].delta.content
