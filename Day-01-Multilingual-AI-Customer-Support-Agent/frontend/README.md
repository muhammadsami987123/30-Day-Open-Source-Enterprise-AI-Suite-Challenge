# 🎨 Frontend — Next.js 15 + Tailwind CSS

The demo UI for the Multilingual AI Customer Support Agent: a light-themed
landing page with 3D hero animations, a demo chatbot, a 3-free-query gate
(Better Auth), and client-side local JSON session storage.

> This folder is bootstrapped separately with `create-next-app` (below) so you
> get the latest Next.js 15 toolchain. The `.env.example` and this README define
> the contract with the backend.

## 📦 Requirements

- Node.js 18.18+ (or 20+)
- The backend running at `http://localhost:8000`

## 🚀 Bootstrap (first time only)

Run inside this `frontend/` folder:

```bash
npx create-next-app@latest . \
  --typescript --tailwind --app --eslint --src-dir --use-npm --import-alias "@/*"
```

If the folder isn't empty, create in a temp dir and copy the files in, keeping
this `README.md` and `.env.example`.

Then add the project dependencies:

```bash
# Better Auth for the freemium login gate
npm install better-auth

# 3D landing animations (React Three Fiber)
npm install three @react-three/fiber @react-three/drei
```

## ⚙️ Environment

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Backend base URL | `http://localhost:8000` |
| `BETTER_AUTH_SECRET` | Session secret for Better Auth | _(generate one)_ |
| `BETTER_AUTH_URL` | Auth base URL | `http://localhost:3000` |
| `NEXT_PUBLIC_FREE_QUERY_LIMIT` | Guest query limit | `3` |

Generate a secret:

```bash
openssl rand -base64 32
```

## ▶️ Run

```bash
npm run dev
```

Open **http://localhost:3000**.

## 🧩 What to Build (Phase 3 checklist)

Layout (light theme only — no dark mode):

- **Navbar** — brand + login/account button.
- **Hero** — headline "Test Your E-Commerce Platform" + 3D animated canvas
  (`@react-three/fiber`).
- **Demo Chatbot** — streaming chat connected to `POST /api/chat`, with an image
  picker (`.png`/`.jpg`/`.jpeg`, validated client-side to < 2 MB before upload).
- **Footer** — links + author credit.

### Freemium gate (Better Auth)

- Track guest query count in local JSON / `sessionStorage`.
- Allow **3** free queries; on query **#4**, open a mandatory login modal.
- After login, remove the cap for the session.

### Local session storage

Persist conversation history and the guest counter client-side. Example shape:

```json
{
  "guestQueryCount": 2,
  "messages": [
    { "role": "user", "content": "Where is my order?" },
    { "role": "assistant", "content": "Could you share your order number?" }
  ]
}
```

### Calling the backend (streaming)

```ts
const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages }),
});

const reader = res.body!.getReader();
const decoder = new TextDecoder();
let reply = "";
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  reply += decoder.decode(value, { stream: true });
  // update UI with `reply`
}
```

### Client-side image validation (before upload)

```ts
const ALLOWED = ["image/png", "image/jpeg"];
const MAX = 2 * 1024 * 1024; // 2 MB

function validateImage(file: File): string | null {
  if (!ALLOWED.includes(file.type)) return "Only PNG or JPG/JPEG allowed.";
  if (file.size > MAX) return "Image must be under 2 MB.";
  return null;
}
```

## 🎨 Design Notes

- **Light theme only.** No dark-mode toggle.
- Keep it clean and professional; follow a consistent spacing scale.
- 3D animation should be subtle and performant (lazy-load the canvas).
