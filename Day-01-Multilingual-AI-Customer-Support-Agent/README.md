<div align="center">

# 🌍 Day 1 — Multilingual AI Customer Support Agent

**A specialized, lightweight AI customer-support agent built strictly for e-commerce platforms.**

Next.js 15 + Tailwind CSS frontend · Python FastAPI backend · OpenAI `gpt-4o`

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111+-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![OpenAI](https://img.shields.io/badge/OpenAI-gpt--4o-412991?logo=openai&logoColor=white)](https://platform.openai.com)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)](https://python.org)

</div>

---

## 📖 Overview

This is **Day 1** of the [30-Day Open-Source Enterprise AI Suite Challenge](../README.md).

The Multilingual AI Customer Support Agent is a focused, production-style assistant that answers **e-commerce** customer queries — order tracking, returns, shipping, product questions — in **any language the user speaks**. It is intentionally guardrailed: off-topic requests are politely declined so the agent never drifts outside customer support.

A freemium gate lets guests ask **3 free questions**; the 4th triggers a login modal (Better Auth). Conversation history and the guest counter are stored **client-side** (browser session + local JSON) — no external database required.

## ✨ Features

- 🛒 **Strict e-commerce guardrails** — system prompt keeps the agent on customer-support topics only.
- 🌐 **Multilingual auto-detection** — replies in the user's language (Urdu, English, Spanish, …) automatically.
- 🔎 **Web search tool** — real-time lookups via OpenAI function calling when internal context is insufficient.
- 🖼️ **Restricted image uploads** — `.png`, `.jpg`, `.jpeg` only, strictly under **2 MB**.
- 🔐 **Freemium query gate** — 3 free guest queries, then Better Auth login on query #4.
- 💾 **Local session storage** — conversation history + usage counter in browser session / local JSON.
- 🎨 **Light-theme UI** — Navbar, Hero, Demo Chatbot, Footer, with 3D landing animations.

## 🏗️ Architecture

```text
┌──────────────────────────┐        HTTP / SSE stream        ┌──────────────────────────┐
│   Next.js 15 Frontend     │  ───────────────────────────▶  │   FastAPI Backend         │
│                           │                                 │                           │
│  • Hero + 3D animations   │                                 │  • /api/chat (streaming)  │
│  • Demo chat UI           │  ◀───────────────────────────  │  • System prompt guardrail│
│  • Better Auth (gate #4)  │        streamed tokens          │  • Web search tool        │
│  • Local JSON session     │                                 │  • Image upload validator │
└──────────────────────────┘                                 └─────────────┬────────────┘
                                                                            │ OpenAI SDK
                                                                            ▼
                                                                    ┌───────────────┐
                                                                    │  gpt-4o       │
                                                                    └───────────────┘
```

## 🧱 Tech Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Frontend** | Next.js 15, Tailwind CSS | App Router, light theme only, 3D animations |
| **Authentication** | Better Auth | 3 free queries, then mandatory login |
| **Backend** | Python, FastAPI | Middleware/server bridging Next.js ↔ AI engine |
| **Storage** | Browser session / local JSON | Client-side history & guest counter |
| **AI / LLM** | OpenAI `gpt-4o` | E-commerce support + web search only |
| **Uploads** | Images only | `.png`, `.jpg`, `.jpeg` — max 2 MB |

## 📁 Folder Structure

```text
Day-01-Multilingual-AI-Customer-Support-Agent/
├── README.md                 # This file
├── TASK.md                   # Detailed execution plan & checklist
├── backend/                  # Python FastAPI service
│   ├── app/
│   │   ├── main.py           # FastAPI app + routes
│   │   ├── core/             # Config & system prompt
│   │   ├── api/              # Route handlers (chat, upload)
│   │   ├── services/         # OpenAI client wrapper
│   │   └── tools/            # Web search tool
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
├── frontend/                 # Next.js 15 app (bootstrapped separately)
│   ├── .env.example
│   └── README.md
└── docs/
    └── GETTING_STARTED.md
```

## 🚀 Quick Start

> Backend and frontend run as two processes. Full step-by-step is in [`docs/GETTING_STARTED.md`](./docs/GETTING_STARTED.md).

### 1. Backend

```bash
cd backend
python -m venv .venv
# Windows:  .venv\Scripts\activate
# macOS/Linux:  source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env      # add your OPENAI_API_KEY
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
# First time only — bootstrap the Next.js app (see frontend/README.md)
npm install
cp .env.example .env.local
npm run dev
```

Open **http://localhost:3000**.

## 🔑 Environment Variables

**Backend** (`backend/.env`):

| Variable | Description |
| :--- | :--- |
| `OPENAI_API_KEY` | Your OpenAI API key |
| `OPENAI_MODEL` | Model name (default `gpt-4o`) |
| `ALLOWED_ORIGINS` | CORS origins (default `http://localhost:3000`) |

**Frontend** (`frontend/.env.local`):

| Variable | Description |
| :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Backend URL (default `http://localhost:8000`) |
| `BETTER_AUTH_SECRET` | Better Auth session secret |
| `FREE_QUERY_LIMIT` | Guest query limit (default `3`) |

## 📡 API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chat` | Streaming chat completion (SSE). Body: `{ messages, language? }` |
| `POST` | `/api/upload` | Validate & accept an image (`.png/.jpg/.jpeg`, ≤ 2 MB) |
| `GET`  | `/health` | Health check |

Interactive docs available at `http://localhost:8000/docs` (Swagger UI) once the backend is running.

## 📸 Screenshots

> _Placeholders — add real screenshots as the UI is built._

| Landing (3D Hero) | Demo Chatbot | Login Gate |
| :---: | :---: | :---: |
| _coming soon_ | _coming soon_ | _coming soon_ |

## 🗺️ Roadmap

- [ ] Voice input (speech-to-text) for support queries
- [ ] Persistent history via optional lightweight DB
- [ ] Admin analytics for common query categories
- [ ] Dark theme (currently light-only by design)

## 🤝 Contributing

See the root [Contributing Guide](../CONTRIBUTING.md).

## 📜 License

MIT — see [LICENSE](../LICENSE).

## 👤 Author

**Muhammad Sami** — [Portfolio](https://muhammad-sami.vercel.app) · [GitHub](https://github.com/muhammadsami987123) · [LinkedIn](https://www.linkedin.com/in/muhammad-sami--)

---

<div align="center">

`ai-customer-support` · `multilingual-ai` · `ecommerce` · `nextjs` · `fastapi` · `gpt-4o` · `openai` · `better-auth`

</div>
