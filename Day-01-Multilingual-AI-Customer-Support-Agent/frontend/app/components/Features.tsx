import {
  CartIcon,
  GlobeIcon,
  ImageIcon,
  LockIcon,
  SaveIcon,
  SearchIcon,
} from "./icons";

const FEATURES = [
  {
    Icon: GlobeIcon,
    title: "Multilingual auto-detect",
    body: "Detects the customer's language from their first message and answers in it — Urdu, English, Spanish, Arabic and more.",
  },
  {
    Icon: CartIcon,
    title: "E-commerce guardrails",
    body: "Strictly scoped to orders, shipping, returns and product support. Off-topic questions are declined politely.",
  },
  {
    Icon: SearchIcon,
    title: "Live web search",
    body: "Calls a search tool through OpenAI function calling when internal context isn't enough to answer.",
  },
  {
    Icon: ImageIcon,
    title: "Image understanding",
    body: "Customers attach an order or product screenshot — PNG or JPG under 2 MB — and the agent reads it.",
  },
  {
    Icon: LockIcon,
    title: "Freemium gate",
    body: "Three free questions per guest, then a sign-in prompt backed by JWT auth and bcrypt password hashing.",
  },
  {
    Icon: SaveIcon,
    title: "Local session",
    body: "Conversation history and the guest counter live in the browser as JSON — no database required.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 border-t border-rule bg-paper-2 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">Capabilities</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
            Everything a support desk needs,
            <span className="italic text-clay"> nothing it doesn&apos;t</span>
          </h2>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ Icon, title, body }, index) => (
            <li
              key={title}
              className="group bg-card p-7 transition hover:bg-clay-tint"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rule bg-paper text-clay transition group-hover:border-clay">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
