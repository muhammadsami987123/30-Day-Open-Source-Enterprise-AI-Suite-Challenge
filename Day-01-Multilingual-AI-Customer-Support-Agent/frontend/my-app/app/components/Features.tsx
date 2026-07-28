const FEATURES = [
  {
    icon: "🌍",
    title: "Multilingual Auto-Detect",
    body: "Replies in the customer's own language — Urdu, English, Spanish and more.",
  },
  {
    icon: "🛒",
    title: "E-Commerce Guardrails",
    body: "Strictly scoped to orders, shipping, returns and product support.",
  },
  {
    icon: "🔎",
    title: "Live Web Search",
    body: "Looks up real-time info via function calling when context runs out.",
  },
  {
    icon: "🖼️",
    title: "Image Uploads",
    body: "Accepts product/order screenshots — PNG or JPG, under 2 MB.",
  },
  {
    icon: "🔐",
    title: "Freemium Gate",
    body: "3 free questions for guests, then a Better Auth login prompt.",
  },
  {
    icon: "💾",
    title: "Local Session",
    body: "Conversation and usage stored client-side as JSON — no database.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Everything you need in a support agent
          </h2>
          <p className="mt-2 text-slate-600">
            Focused, fast, and built for real e-commerce workflows.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
