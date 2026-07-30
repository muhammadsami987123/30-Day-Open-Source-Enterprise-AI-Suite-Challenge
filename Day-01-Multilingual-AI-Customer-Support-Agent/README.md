<div align="center">

# 🛍️ Day 1 — ShopSense: Multilingual AI Shopping Assistant

**A complete SaaS platform for building an AI shopping assistant you can embed in any storefront.**

Next.js 16 + Tailwind CSS v4 frontend · FastAPI backend · OpenAI `gpt-4o`

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111+-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![OpenAI](https://img.shields.io/badge/OpenAI-gpt--4o-412991?logo=openai&logoColor=white)](https://platform.openai.com)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)](https://python.org)

</div>

---

## 📖 Overview

This is **Day 1** of the [30-Day Open-Source Enterprise AI Suite Challenge](../README.md).

**ShopSense** is a multilingual AI shopping assistant that answers e-commerce
questions — product discovery, recommendations, sizing, order status, returns —
in whatever language the shopper types. Merchants sign up, shape the assistant in
a workspace, and embed it on their storefront with a single script tag or two
HTTP endpoints.

It shipped as a full SaaS surface rather than a bare demo: marketing site,
authentication, a gated workspace, pricing and checkout, integration docs, and a
complete set of legal pages.

**Guests get 3 free questions.** The fourth opens the login wall, and the chat
workspace at `/dashboard` is gated behind `AuthGuard` — signed-out visitors are
redirected to login and returned to where they were heading.

## ✨ Features

### The assistant

- 🌐 **Automatic language detection** — replies in the shopper's language (Urdu, English, Spanish, …) with no locale wiring.
- 🛒 **Commerce-only guardrails** — a server-side system prompt keeps it on shopping topics and declines everything else.
- 🖼️ **Image understanding** — a shopper photographs a product or pastes a screenshot; PNG/JPG under 2 MB.
- 🔎 **Web search tool** — real-time lookups via OpenAI function calling when internal context runs out. Degrades gracefully without a Tavily key.
- ⚡ **Token streaming** — the first words render immediately instead of after a spinner.

### The platform

- 🔐 **Email + password auth** — bcrypt hashes, signed JWTs, single-use password-reset tokens.
- 🚪 **Gated workspace** — `/dashboard` requires a session; the return path is stored in `sessionStorage`, never a query string, so it can't be used for open redirects.
- 📋 **Prompt library** — 8 ready templates across Discovery, Recommendation, Support and Merchandising. View, copy, or reuse in one click, each with a **portable version** you can paste into any other AI tool.
- 🎓 **Transparency panels** — how the assistant is trained (base model → system instructions → tools → your context) and exactly which capabilities are live vs planned.
- 💳 **Pricing and checkout** — three plans, monthly/yearly toggle, comparison table, and a validating checkout form. *No payment processor is connected; nothing is charged.*
- 🔌 **Integration guide** — copy-paste snippets for the embed widget, curl, Node, Python and the vision flow.
- 📄 **Complete legal set** — terms, privacy, cookies, refunds, plus an honest security page listing real controls *and* known gaps.

## 🏗️ Architecture

```text
┌───────────────────────────────┐      HTTP + streamed tokens      ┌──────────────────────────────┐
│   Next.js 16 Frontend          │  ─────────────────────────────▶ │   FastAPI Backend             │
│                                │                                  │                               │
│  Public   /  /pricing          │                                  │  /api/chat     (streaming)    │
│           /integrations        │  ◀───────────────────────────── │  /api/upload   (image guard)  │
│           /about /security     │                                  │  /api/auth/*   (JWT + bcrypt) │
│  Auth     /auth/login|signup   │                                  │                               │
│  Gated    /dashboard ──────────┼── AuthGuard ──▶ redirect if out  │  System prompt (server-side)  │
│                                │                                  │  SQLite user store            │
│  localStorage: session +       │                                  └──────────────┬───────────────┘
│  transcript + guest counter    │                                                 │ OpenAI SDK
└───────────────────────────────┘                                                 ▼
                                                                          ┌────────────────┐
                                                                          │  gpt-4o        │
                                                                          │  + web_search  │
                                                                          └────────────────┘
```

**Why the system prompt stays on the server:** if the browser could send a
`system` message, any shopper could rewrite the assistant's scope. The API
rejects a client-supplied `system` role with `422`.

## 🧱 Tech Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Frontend** | Next.js 16.2, React 19.2 | App Router, TypeScript, server components by default |
| **Styling** | Tailwind CSS v4 | `@theme inline` tokens, no JS config, light theme only |
| **Type system** | TypeScript 5 | `tsc --noEmit` clean |
| **Backend** | Python 3.11+, FastAPI | Streaming responses, Pydantic v2 validation |
| **Auth** | PyJWT + bcrypt | Signed tokens, hashed passwords, no fallback secret |
| **Database** | SQLite | Email, password hash, timestamps — nothing else |
| **AI / LLM** | OpenAI `gpt-4o` | Vision + function calling |
| **Search** | Tavily (optional) | Omit the key and the tool degrades gracefully |

## 🗺️ Pages

| Route | Access | Purpose |
| :--- | :---: | :--- |
| `/` | Public | Hero, live demo, features, how-it-works, testimonials, API integration |
| `/pricing` | Public | Three plans, monthly/yearly toggle, comparison table, billing FAQ |
| `/payment` | Public | Checkout form and order summary (demo — nothing is charged) |
| `/integrations` | Public | Embed snippet, API reference, platform guides |
| `/security` | Public | Concrete controls and an honest list of known limitations |
| `/about` | Public | What this project is, the stack, and how it was built |
| `/founder` | Public | Muhammad Sami — experience, skills, certifications |
| `/contact` | Public | Channels, location, FAQ, and a contact form |
| `/terms` `/privacy` `/cookies` `/refunds` | Public | Legal set |
| `/auth/signup` `/auth/login` `/auth/password-reset` | Public | Account flows |
| `/dashboard` | 🔒 **Gated** | Prompt library, chat workspace, training and capability panels |

## 📁 Folder Structure

```text
Day-01-Multilingual-AI-Customer-Support-Agent/
├── README.md                     # This file
├── TASK.md                       # Execution plan & checklist
├── backend/
│   ├── app/
│   │   ├── main.py               # FastAPI app, CORS, health
│   │   ├── core/
│   │   │   ├── config.py         # Env-based settings
│   │   │   ├── auth.py           # JWT + bcrypt helpers
│   │   │   ├── database.py       # SQLite user store
│   │   │   └── prompts.py        # Commerce guardrail system prompt
│   │   ├── api/
│   │   │   ├── routes.py         # /chat and /upload
│   │   │   └── auth.py           # signup, login, me, password reset
│   │   ├── services/
│   │   │   ├── openai_client.py  # Streaming + tool handling
│   │   │   └── upload_validator.py
│   │   └── tools/web_search.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   └── app/
│       ├── page.tsx              # Landing page
│       ├── not-found.tsx         # 404
│       ├── dashboard/            # Gated workspace
│       ├── auth/                 # login, signup, password-reset
│       ├── components/           # 17 components (Hero, ChatPanel, PromptLibrary…)
│       └── lib/                  # api, auth, session, prompts, plans, snippets
└── docs/GETTING_STARTED.md
```

## 🚀 Quick Start

Backend and frontend run as two processes.

### 1. Backend

```bash
cd backend
python -m venv .venv

# Windows (bash):        source .venv/Scripts/activate
# Windows (PowerShell):  .venv\Scripts\Activate.ps1
# macOS / Linux:         source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
```

Now edit `backend/.env` and set two values:

```bash
# Your OpenAI key
OPENAI_API_KEY=sk-...

# Generate a JWT secret:
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Then run it:

```bash
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open **http://localhost:3000**.

> ⚠️ `JWT_SECRET` is required. If it is unset, the backend generates an ephemeral
> one and prints a startup warning — sessions will not survive a restart. There is
> deliberately **no hardcoded fallback secret**.

## 🔑 Environment Variables

**Backend** (`backend/.env`):

| Variable | Required | Description |
| :--- | :---: | :--- |
| `OPENAI_API_KEY` | ✅ | Your OpenAI API key |
| `JWT_SECRET` | ✅ | Session signing secret — generate a strong random value |
| `OPENAI_MODEL` | — | Model name (default `gpt-4o`) |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | — | Token lifetime (default `60`) |
| `ALLOWED_ORIGINS` | — | CORS origins (default `http://localhost:3000`) |
| `TAVILY_API_KEY` | — | Enables live web search; omit to disable it gracefully |

**Frontend** (`frontend/.env.local`):

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Backend base URL | `http://localhost:8000` |
| `NEXT_PUBLIC_FREE_QUERY_LIMIT` | Guest question limit | `3` |

## 📡 API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chat` | Streaming chat. Body: `{ messages }` with `user`/`assistant` roles and optional `images`. Rejects a client `system` role with `422`. Caps at 40 messages / 8,000 chars each. |
| `POST` | `/api/upload` | Validates a PNG or JPG ≤ 2 MB (`multipart/form-data`, `file` field) and returns a data URL. |
| `POST` | `/api/auth/signup` | Create an account. Returns a JWT. |
| `POST` | `/api/auth/login` | Sign in. Returns a JWT. |
| `GET` | `/api/auth/me` | Current user from the bearer token. |
| `POST` | `/api/auth/password-reset/request` | Issue a single-use reset token. |
| `POST` | `/api/auth/password-reset/confirm` | Consume the token and set a new password. |
| `GET` | `/health` | Health check. |

Swagger UI: `http://localhost:8000/docs`.

### Try it

```bash
curl -N -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Mera order kahan hai?"}]}'
```

The reply should stream back in Urdu and stay inside commerce scope.

## 🧪 How to Test It

Four checks that actually exercise the interesting behaviour:

1. **Multilingual** — ask the same question in English and Urdu. The reply language should follow the question, not a setting.
2. **Vision** — upload a blurry product screenshot and ask what it is.
3. **Guardrails** — ask something off-topic ("write me a poem"). It should decline and steer back to shopping.
4. **Auth gate** — sign out, then open `/dashboard` directly. You should land on login and be returned to the workspace after signing in.

## 🔒 Security Notes

What is in place:

- Passwords hashed with **bcrypt**; never logged in readable form.
- **No hardcoded fallback JWT secret** — an unset one generates an ephemeral key and warns at startup.
- Password reset tokens are **single-use** and expire.
- System prompt lives **server-side only**; a client `system` role is rejected with `422`.
- Uploads checked against a **MIME allowlist**, not the file extension.
- Transcripts stay in the shopper's browser — the database holds only email, hash and timestamps.

What is not:

- No SOC 2, no third-party audit. This is a demo project.
- Messages and images go to OpenAI under their terms.
- SQLite in the reference deployment — use a managed database at scale.
- Minimal rate limiting. Add your own before exposing this publicly.

Full detail on the `/security` page.

## 🗺️ Roadmap

- [ ] Wire a real payment processor behind the checkout form
- [ ] Ship the embeddable widget bundle referenced in the integration docs
- [ ] Product catalogue ingestion so recommendations use real inventory
- [ ] Voice input for support queries
- [ ] Persistent conversation history via an optional database
- [ ] Automated test suite (backend `pytest`, frontend component tests)

## 🤝 Contributing

See the root [Contributing Guide](../CONTRIBUTING.md).

## 📜 License

MIT — see [LICENSE](../LICENSE).

## 👤 Author

**Muhammad Sami** — [Portfolio](https://muhammad-sami.vercel.app) · [GitHub](https://github.com/muhammadsami987123) · [LinkedIn](https://www.linkedin.com/in/muhammad-sami--)

---

<div align="center">

`ai-shopping-assistant` · `multilingual-ai` · `ecommerce` · `nextjs` · `fastapi` · `gpt-4o` · `openai` · `saas`

</div>
