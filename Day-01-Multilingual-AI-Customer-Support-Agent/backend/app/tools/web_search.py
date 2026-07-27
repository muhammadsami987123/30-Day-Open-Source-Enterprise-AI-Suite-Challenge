"""Web search tool exposed to the model via OpenAI function calling.

Uses Tavily if TAVILY_API_KEY is set; otherwise returns a graceful message so
the agent can continue without crashing.
"""
from __future__ import annotations

import httpx

from app.core.config import get_settings

# OpenAI function-calling schema for this tool.
WEB_SEARCH_TOOL = {
    "type": "function",
    "function": {
        "name": "web_search",
        "description": (
            "Search the web for real-time e-commerce information (shipping "
            "carrier status, product specs, general availability) when internal "
            "context is insufficient."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "The search query, phrased for a search engine.",
                }
            },
            "required": ["query"],
        },
    },
}


async def run_web_search(query: str) -> str:
    """Execute a web search and return a compact, model-friendly summary."""
    settings = get_settings()

    if not settings.tavily_api_key:
        return (
            "Web search is not configured (no TAVILY_API_KEY). "
            "Answer using existing knowledge and clearly note any uncertainty."
        )

    try:
        async with httpx.AsyncClient(timeout=15) as client:
            resp = await client.post(
                "https://api.tavily.com/search",
                json={
                    "api_key": settings.tavily_api_key,
                    "query": query,
                    "max_results": 5,
                    "search_depth": "basic",
                },
            )
            resp.raise_for_status()
            data = resp.json()
    except (httpx.HTTPError, ValueError) as exc:
        return f"Web search failed: {exc}. Answer from existing knowledge instead."

    results = data.get("results", [])
    if not results:
        return "No relevant web results found."

    lines = []
    for item in results:
        title = item.get("title", "").strip()
        url = item.get("url", "").strip()
        content = item.get("content", "").strip()
        lines.append(f"- {title} ({url})\n  {content}")
    return "Web search results:\n" + "\n".join(lines)
