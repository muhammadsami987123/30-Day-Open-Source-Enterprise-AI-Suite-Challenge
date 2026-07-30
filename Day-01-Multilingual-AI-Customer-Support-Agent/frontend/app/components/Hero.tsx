import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";

const LANGUAGES = [
  "English",
  "اردو",
  "Español",
  "العربية",
  "Français",
  "Deutsch",
  "हिन्दी",
  "中文",
  "Português",
  "Türkçe",
];

const PROOF = [
  "No credit card",
  "Embeds in one line",
  "Answers in 40+ languages",
];

const TRANSCRIPT = [
  {
    role: "user" as const,
    text: "Need a jacket for Karachi winter, under 8000 PKR",
  },
  {
    role: "assistant" as const,
    text: "Three that suit a mild winter: the Quilted Bomber (6,499), Fleece Overshirt (5,200) and Padded Gilet (7,850). The bomber layers best for 12–18°C evenings.",
  },
  { role: "user" as const, text: "Medium available?" },
  {
    role: "assistant" as const,
    text: "Bomber and gilet, yes. The overshirt is out until 4 Aug — want me to notify you?",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-rule">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-lines absolute inset-0" />
        <div className="halo animate-pulse-soft absolute -left-32 top-0 h-[26rem] w-[26rem]" />
        <div className="halo animate-pulse-soft absolute -right-28 bottom-0 h-[24rem] w-[24rem]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="eyebrow animate-rise inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-pine" aria-hidden="true" />
            AI shopping assistant platform
          </p>

          <h1 className="animate-rise delay-1 mt-6 font-display text-5xl leading-[1.02] text-ink sm:text-7xl">
            Your storefront,
            <br />
            with a <span className="italic text-clay">shop assistant</span>
            <br />
            who never sleeps.
          </h1>

          <p className="animate-rise delay-2 mt-7 max-w-lg text-lg leading-relaxed text-ink-2">
            Build an AI assistant that guides shoppers to the right product,
            answers order and return questions in their own language, and reads
            the screenshots they send. Design it here, embed it on your store.
          </p>

          <div className="animate-rise delay-3 mt-9 flex flex-wrap gap-3">
            <Link
              href="/auth/signup"
              className="group inline-flex h-13 items-center gap-2 rounded-xl bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              Build yours free
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#demo"
              className="inline-flex h-13 items-center rounded-xl border border-rule-strong bg-card px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              Try the live demo
            </a>
          </div>

          <ul className="animate-rise delay-4 mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-7">
            {PROOF.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 font-mono text-xs text-ink-3"
              >
                <CheckIcon className="h-3.5 w-3.5 text-pine" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-rise delay-2">
          <div className="animate-float rounded-3xl border border-rule bg-card p-5 shadow-[0_28px_80px_rgb(23_21_15/0.10)]">
            <div className="flex items-center justify-between border-b border-rule pb-3.5">
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-3">
                <span
                  className="h-2 w-2 rounded-full bg-pine"
                  aria-hidden="true"
                />
                Assistant
              </span>
              <span className="font-mono text-xs text-ink-3">
                yourstore.com
              </span>
            </div>

            <div className="space-y-3 pt-5">
              {TRANSCRIPT.map((line, index) => (
                <div
                  key={index}
                  className={`flex ${
                    line.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <p
                    className={`max-w-[86%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      line.role === "user"
                        ? "bg-ink text-paper"
                        : "border border-rule bg-paper text-ink"
                    }`}
                  >
                    {line.text}
                  </p>
                </div>
              ))}
              <div className="flex justify-start">
                <span
                  className="flex items-center gap-1.5 rounded-2xl border border-rule bg-paper px-4 py-3"
                  aria-hidden="true"
                >
                  <span className="typing-dot" />
                  <span className="typing-dot [animation-delay:0.15s]" />
                  <span className="typing-dot [animation-delay:0.3s]" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex overflow-hidden border-t border-rule bg-paper-2 py-3">
        <div
          className="animate-marquee flex shrink-0 items-center gap-8 pr-8"
          aria-hidden="true"
        >
          {[...LANGUAGES, ...LANGUAGES].map((language, index) => (
            <span
              key={index}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-ink-3"
            >
              {language}
              <span className="text-clay">·</span>
            </span>
          ))}
        </div>
        <p className="sr-only">
          The assistant replies in over forty languages, including English,
          Urdu, Spanish, Arabic, French, German, Hindi, Chinese, Portuguese and
          Turkish.
        </p>
      </div>
    </section>
  );
}
