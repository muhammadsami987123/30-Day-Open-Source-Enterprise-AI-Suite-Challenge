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
    Icon: SearchIcon,
    title: "Product discovery",
    body: "Shoppers describe what they want in their own words. The assistant narrows the catalogue to a shortlist and explains why each option fits.",
  },
  {
    Icon: CartIcon,
    title: "Recommendations that convert",
    body: "Size guidance, honest comparisons and genuinely complementary bundles — the kind of advice that lifts basket value without feeling pushy.",
  },
  {
    Icon: GlobeIcon,
    title: "Multilingual by default",
    body: "Detects the language of each message and answers in it. Your Karachi and Madrid customers both get a native-sounding reply.",
  },
  {
    Icon: ImageIcon,
    title: "Reads screenshots",
    body: "Customers send pictures, not paragraphs. Attach a checkout error or a damaged item and the assistant works from what it sees.",
  },
  {
    Icon: LockIcon,
    title: "Scope guardrails",
    body: "Locked to commerce. The system prompt lives server-side and the API rejects client-supplied roles, so the scope can't be argued away.",
  },
  {
    Icon: SaveIcon,
    title: "Prompt library",
    body: "Start from tested prompts for discovery, support and merchandising. Copy the portable version into any other AI tool you use.",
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
            Everything a storefront assistant needs,
            <span className="italic text-clay"> nothing it doesn&apos;t</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-2">
            A narrow assistant that does six things well beats a general
            chatbot that will answer anything at all.
          </p>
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
