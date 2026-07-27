# 🚀 Getting Started — Day 1

Full local setup for the Multilingual AI Customer Support Agent. You'll run two
processes: the **FastAPI backend** and the **Next.js frontend**.

## 1. Prerequisites

- Python **3.11+**
- Node.js **18.18+** (or 20+)
- An **OpenAI API key** — https://platform.openai.com/api-keys
- (Optional) A **Tavily API key** for live web search — https://tavily.com

## 2. Clone & enter the project

```bash
git clone https://github.com/muhammadsami987123/30-Day-Open-Source-Enterprise-AI-Suite-Challenge.git
cd "30-Day-Open-Source-Enterprise-AI-Suite-Challenge/Day-01-Multilingual-AI-Customer-Support-Agent"
```

## 3. Start the backend

```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate    # Windows bash
# source .venv/bin/activate       # macOS/Linux
pip install -r requirements.txt
cp .env.example .env
# edit .env → set OPENAI_API_KEY
uvicorn app.main:app --reload --port 8000
```

Verify: open http://localhost:8000/health → `{"status":"ok","model":"gpt-4o"}`

## 4. Start the frontend

In a **second terminal**:

```bash
cd frontend
# First time only — bootstrap Next.js 15 (see frontend/README.md)
npx create-next-app@latest . --typescript --tailwind --app --eslint --src-dir --use-npm --import-alias "@/*"
npm install better-auth three @react-three/fiber @react-three/drei
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## 5. Smoke test

```bash
curl -N -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Where is my order #12345?"}]}'
```

Try an off-topic question ("write me a poem") — the agent should politely decline
and redirect to customer support. Try Urdu or Spanish — it should reply in the
same language.

## 6. Troubleshooting

| Problem | Fix |
| :--- | :--- |
| `OPENAI_API_KEY is not set` | Set the key in `backend/.env` and restart uvicorn. |
| CORS error in browser | Ensure `ALLOWED_ORIGINS` includes `http://localhost:3000`. |
| Web search "not configured" | Add `TAVILY_API_KEY` to `backend/.env` (optional). |
| Upload rejected | Only `.png/.jpg/.jpeg` under 2 MB are accepted. |

See the [backend README](../backend/README.md) and
[frontend README](../frontend/README.md) for details.
