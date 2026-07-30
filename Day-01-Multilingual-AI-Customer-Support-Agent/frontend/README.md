# 🎨 Frontend — Next.js 16 + Tailwind CSS v4

The ShopSense web platform: marketing site, authentication, a gated chat
workspace, pricing and checkout, integration docs, and the legal set.

> ⚠️ **This is Next.js 16.** APIs and conventions differ from earlier versions.
> See [`AGENTS.md`](./AGENTS.md) — read the relevant guide in
> `node_modules/next/dist/docs/` before writing code.

## 📦 Requirements

- Node.js 20+
- The backend running at `http://localhost:8000`

## 🚀 Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open **http://localhost:3000**.

## ⚙️ Environment

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Backend base URL | `http://localhost:8000` |
| `NEXT_PUBLIC_FREE_QUERY_LIMIT` | Guest question limit before the login wall | `3` |

There is no auth secret here — sessions are issued and signed by the backend.

## 📜 Scripts

```bash
npm run dev     # Dev server
npm run build   # Production build
npm start       # Serve the production build
npm run lint    # ESLint
npx tsc --noEmit  # Type check
```

## 🗂️ Structure

```text
app/
├── page.tsx            # Landing page
├── layout.tsx          # Root layout, fonts, metadata
├── not-found.tsx       # 404
├── globals.css         # Tailwind v4 theme tokens + utilities
├── dashboard/          # 🔒 Gated workspace
├── auth/               # login, signup, password-reset
├── about/ founder/ contact/
├── pricing/ payment/ integrations/ security/
├── terms/ privacy/ cookies/ refunds/
├── components/         # Hero, ChatPanel, PromptLibrary, AuthGuard, …
└── lib/                # api, auth, session, returnTo, prompts, plans, snippets
```

## 🎨 Design System

Light theme only — no dark mode. Tailwind v4 with `@theme inline` tokens defined
in `globals.css`; there is **no `tailwind.config.js`**.

| Token | Use |
| :--- | :--- |
| `paper` `paper-2` `paper-3` | Page backgrounds, warm off-white |
| `card` | Raised surfaces |
| `ink` `ink-2` `ink-3` | Text, in descending emphasis |
| `clay` `clay-bright` `clay-tint` | Primary accent (terracotta) |
| `pine` `pine-tint` | Success and confirmation |
| `rule` `rule-strong` | Borders and dividers |

Type: **Instrument Serif** for display, **Manrope** for body, **JetBrains Mono**
for code and eyebrows. Utility classes `.eyebrow`, `.font-display`,
`.grid-lines`, `.halo`, `.animate-rise` live in `globals.css`.

## 🔐 Auth & Gating

`app/components/AuthGuard.tsx` wraps gated routes. When a signed-out visitor
opens one, it stores the intended path and redirects to login.

The return path lives in **`sessionStorage`, not a query string** — see
`app/lib/returnTo.ts`. That is deliberate: a `?next=` parameter lets a third
party link to `/auth/login?next=https://evil.example` and turn the login page
into an open redirect. Paths are additionally validated to start with `/` and
not `//`.

Browser storage in use:

| Key | Contents |
| :--- | :--- |
| `mcsa.auth.v1` | Session token and user |
| `mcsa.session.v1` | Conversation transcript and guest counter |
| `mcsa.returnTo` | Post-login destination (cleared on use) |

## ♿ Accessibility

- 4.5:1 minimum text contrast
- 44px minimum touch targets (`min-h-11`)
- Visible focus rings on every interactive element
- `aria-live` on streaming replies, `role="alert"` on form errors
- Proper `tablist` semantics on the code-sample tabs
- `prefers-reduced-motion` respected by all animations
