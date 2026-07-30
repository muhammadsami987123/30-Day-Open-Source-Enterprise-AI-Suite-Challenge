# 🚀 Day 1: Multilingual AI Customer Support Agent (E-Commerce Focus)

A specialized, lightweight AI customer support agent designed strictly for e-commerce platforms. Built with **Next.js 15** and **Tailwind CSS** for the frontend, connected to a **Python FastAPI** backend powered by the **OpenAI SDK (`gpt-4o`)**.

---

## 📌 Architectural Overview

```text
[ Root Directory ]
├── README.md                # Project-wide Day 1 Overview & Setup
├── TASK.md                  # Detailed Execution Plan & Checklist
├── /frontend (Next.js 15)   # UI, 3D Animations, Better Auth, Chat Interface
└── /backend (Python)        # FastAPI Server, OpenAI SDK, Tools & Utilities
```

---

## 🛠️ Tech Stack & Specifications

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Frontend** | Next.js 15, Tailwind CSS | App Router, Light Theme Only, 3D Animations |
| **Authentication** | Better Auth | 3-Free-Queries limit before enforcing authentication |
| **Backend / Middleware**| Python (FastAPI) | FastAPI Middleware/Server connecting Next.js to AI Engine |
| **Database / Storage** | Browser Session / Local JSON | Client-side session and local JSON state persistence |
| **AI / LLM** | OpenAI `gpt-4o` | Strictly constrained to E-Commerce Support + Web Search |
| **Upload Specs** | Image Files Only | Supports `.png`, `.jpg`, `.jpeg` (Max size: 2 MB) |

---

## 📑 Feature & Constraint Specifications

1. **Strict E-Commerce Guardrails:**
   * System prompt strictly enforces customer support context (order tracking, returns, product inquiries).
   * Out-of-scope queries are gracefully declined.
2. **Web Search Tool Integration:**
   * Equipped with a search tool for real-time e-commerce lookups when internal context is insufficient.
3. **Multilingual Auto-Detection:**
   * Automatically responds in whatever language the user speaks (Urdu, English, Spanish, etc.).
4. **Restricted Media Uploads:**
   * Accepts **PNG** and **JPG/JPEG** formats only (strictly `< 2 MB`). Rejects all other file types (e.g., `.zip`, `.pdf`).
5. **Freemium Query Gate (Better Auth):**
   * Guest users can ask up to **3 questions** on the demo page.
   * Query #4 triggers a mandatory login modal powered by **Better Auth**.
6. **Local Session / JSON Storage:**
   * Uses browser session and local JSON format to manage conversation history and guest usage counters without external DB overhead.
7. **Frontend & Design Requirements:**
   * **Light Theme Only** (No dark mode toggle).
   * **3D Animations** on the landing page.
   * Standard Layout: Navbar, Hero Section ("Test Your E-Commerce Platform"), Demo Chatbot Section, and Footer.

---

## 📅 Step-by-Step Implementation Tasks

### Phase 1: Repository Structure & Readmes
- [x] Initialize root directory with `README.md` and `TASK.md`.
- [x] Set up `/frontend` folder with `frontend/README.md` (Next.js 15 bootstrap instructions).
- [x] Set up `/backend` with FastAPI scaffold and `backend/README.md`.

### Phase 2: Python FastAPI Backend (`gpt-4o`)
- [x] Write system prompt restricting agent strictly to E-Commerce Customer Support.
- [x] Bind Web Search tool to the OpenAI function-calling interface.
- [x] Build `/api/chat` streaming endpoint using FastAPI.
- [x] Add image upload validation utility (`.png`, `.jpg`, `.jpeg` only, max 2 MB).

### Phase 3: Next.js Frontend, Local Session & Auth
- [x] Build light-theme layout with Navbar, Hero, Demo Chat and Footer.
- [x] Implement local session handling for conversation history and guest counter.
- [x] Integrate user session management (JWT issued by the FastAPI backend).
- [x] Build file picker with client-side `.png`/`.jpg` and 2 MB validation before API dispatch.

> **Deviation from the original plan:** Better Auth and React Three Fiber were
> dropped. Auth is issued by our own FastAPI backend, which avoids running two
> session systems side by side; the 3D hero canvas was replaced with a lighter
> editorial layout that performs better and needs no WebGL.

### Phase 4: Bug Fixes & Hardening
- [x] Fix signup returning `400` — `passlib` is incompatible with bcrypt 5.x.
- [x] Fix password reset updating the wrong account on a SQL join `id` collision.
- [x] Remove the hardcoded fallback JWT secret; warn at startup when unset.
- [x] Reject a client-supplied `system` role with `422` so guardrails can't be overwritten.
- [x] Cap chat history at 40 messages and 8,000 characters per message.

### Phase 5: SaaS Platform Build-out
- [x] Reposition as **ShopSense**, an AI shopping assistant platform.
- [x] Gate `/dashboard` behind login, with an open-redirect-safe return path.
- [x] Rebuild login, signup and password reset as premium pages.
- [x] Expand the homepage: how-it-works, testimonials, API integration.
- [x] Build the workspace: prompt library, training and capability panels.
- [x] Build pricing and checkout pages.
- [x] Build integrations, security, about, founder, contact and 404 pages.
- [x] Build the legal set: terms, privacy, cookies, refunds.
- [x] Update all four READMEs and the changelog to match what shipped.

### Phase 6: Verification
- [x] `npx tsc --noEmit` — clean.
- [ ] `npx eslint .`
- [ ] `npx next build`
- [ ] Verify FastAPI connects to Next.js end to end.
- [ ] Test the 3-query limit and login redirection.
- [ ] Confirm chat state persists and reloads from local session storage.
- [ ] Test commerce guardrails with off-topic queries.
- [ ] Verify image analysis with `.png` and `.jpg` uploads.

---

## 🧩 Legend

- [x] Done  ·  [ ] Pending

> Code is complete across backend and frontend. The remaining Phase 6 boxes are
> manual runs that need `OPENAI_API_KEY` and both servers up — see the Quick Start
> in [`README.md`](./README.md).
