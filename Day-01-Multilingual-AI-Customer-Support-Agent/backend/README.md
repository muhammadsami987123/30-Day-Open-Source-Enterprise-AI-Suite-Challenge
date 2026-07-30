# 🐍 Backend — FastAPI + OpenAI `gpt-4o`

FastAPI service that powers the Multilingual AI Customer Support Agent. It streams
chat completions from OpenAI `gpt-4o`, enforces e-commerce guardrails via the
system prompt, exposes a `web_search` tool, and validates image uploads.

## 📦 Requirements

- Python 3.11+
- An OpenAI API key

## ⚙️ Setup

```bash
# from Day-01-.../backend
python -m venv .venv

# Activate the virtual environment
# Windows (bash):   source .venv/Scripts/activate
# Windows (PowerShell): .venv\Scripts\Activate.ps1
# macOS / Linux:    source .venv/bin/activate

pip install -r requirements.txt

# Configure environment
cp .env.example .env
# then edit .env and set OPENAI_API_KEY
```

## ▶️ Run

```bash
uvicorn app.main:app --reload --port 8000
```

- API base: `http://localhost:8000/api`
- Swagger docs: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/health`

## 📡 Endpoints

### `POST /api/chat`
Streams the assistant reply as plain-text chunks.

```json
{
  "messages": [
    { "role": "user", "content": "Where is my order #12345?" }
  ]
}
```

### `POST /api/upload`
Validates an image (`.png`/`.jpg`/`.jpeg`, ≤ 2 MB). Send as `multipart/form-data`
with a `file` field. Returns `400` for invalid type/size.

```bash
curl -F "file=@product.png" http://localhost:8000/api/upload
```

## 🗂️ Structure

```text
backend/
├── app/
│   ├── main.py                  # FastAPI app + CORS + health
│   ├── core/
│   │   ├── config.py            # Env-based settings
│   │   └── prompts.py           # E-commerce guardrail system prompt
│   ├── api/
│   │   └── routes.py            # /chat and /upload
│   ├── services/
│   │   ├── openai_client.py     # Streaming + tool handling
│   │   └── upload_validator.py  # Image validation
│   └── tools/
│       └── web_search.py        # web_search function tool (Tavily)
├── requirements.txt
└── .env.example
```

## 🧪 Quick Test

```bash
curl -N -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Mera order kahan hai?"}]}'
```

The agent should reply in Urdu (matching the user's language) and stay within
e-commerce support scope.


