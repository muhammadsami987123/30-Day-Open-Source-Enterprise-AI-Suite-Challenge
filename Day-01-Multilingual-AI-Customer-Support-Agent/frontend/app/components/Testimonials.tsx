const TESTIMONIALS = [
  {
    quote:
      "We were staffing a night shift purely to answer 'where is my order'. The assistant absorbed almost all of it, and it does it in Urdu — which our old widget never could.",
    name: "Ayesha Raza",
    role: "Head of Operations",
    company: "Meraki Threads",
    metric: "68%",
    metricLabel: "of tickets resolved without a human",
  },
  {
    quote:
      "The sizing conversations are what surprised me. Returns from wrong-size orders dropped noticeably in the first month, because customers actually get asked the right questions before checkout.",
    name: "Daniel Okafor",
    role: "Founder",
    company: "Northgate Supply",
    metric: "−22%",
    metricLabel: "size-related returns",
  },
  {
    quote:
      "I'd tried a general chatbot before and pulled it after a week — customers got it talking about anything but our products. This one stays in its lane, which is the whole reason it shipped.",
    name: "Lucía Fernández",
    role: "E-commerce Lead",
    company: "Casa Verde",
    metric: "0",
    metricLabel: "off-topic escalations",
  },
];

const LOGOS = [
  "Meraki Threads",
  "Northgate Supply",
  "Casa Verde",
  "Lumen Goods",
  "Sable & Oak",
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-rule bg-paper-2 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">Customer feedback</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
            What merchants say after the{" "}
            <span className="italic text-clay">first month</span>
          </h2>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule lg:grid-cols-3">
          {TESTIMONIALS.map(
            ({ quote, name, role, company, metric, metricLabel }) => (
              <li key={name} className="flex flex-col bg-card p-8">
                <p className="font-display text-4xl leading-none text-clay">
                  {metric}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink-3">
                  {metricLabel}
                </p>

                <blockquote className="mt-7 flex-1 border-l-2 border-rule pl-5 text-sm leading-relaxed text-ink-2">
                  {quote}
                </blockquote>

                <footer className="mt-7 flex items-center gap-3 border-t border-rule pt-5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule bg-paper font-mono text-xs text-ink-2"
                    aria-hidden="true"
                  >
                    {name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">
                      {name}
                    </span>
                    <span className="block text-xs text-ink-3">
                      {role}, {company}
                    </span>
                  </span>
                </footer>
              </li>
            )
          )}
        </ul>

        <div className="mt-12 border-t border-rule pt-8">
          <p className="text-center font-mono text-xs uppercase tracking-widest text-ink-3">
            Example storefronts
          </p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {LOGOS.map((logo) => (
              <li
                key={logo}
                className="font-display text-xl text-ink-3 transition hover:text-ink"
              >
                {logo}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-xs text-ink-3">
            Quotes and figures above are illustrative examples for this
            open-source demo, not real customer results.
          </p>
        </div>
      </div>
    </section>
  );
}
