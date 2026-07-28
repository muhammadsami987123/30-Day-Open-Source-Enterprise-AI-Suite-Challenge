import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import {
  ArrowRightIcon,
  BoltIcon,
  GlobeIcon,
  ImageIcon,
  SearchIcon,
  ShieldIcon,
} from "../components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why we built a narrow, guardrailed AI support agent for e-commerce instead of another general-purpose chatbot.",
};

const PRINCIPLES = [
  {
    Icon: ShieldIcon,
    title: "Narrow beats clever",
    body: "The agent answers orders, shipping, returns, payments and product questions. Ask it to write a poem and it politely declines. A support bot that refuses to leave its lane is a support bot you can put in front of customers.",
  },
  {
    Icon: GlobeIcon,
    title: "Reply in the customer's language",
    body: "No language picker, no locale setting. The model detects the language of the question and answers in it — Urdu, Spanish, Arabic, Hindi, French, or English.",
  },
  {
    Icon: SearchIcon,
    title: "Grounded, not guessed",
    body: "When a question needs current information, the agent calls a web search tool instead of inventing an answer. Tool calls stream back inside the same response.",
  },
  {
    Icon: ImageIcon,
    title: "Screenshots are evidence",
    body: "Customers send pictures, not paragraphs. Attach a PNG or JPG of an order confirmation or a damaged item and the agent reads it as part of the conversation.",
  },
];

const STACK = [
  { label: "Frontend", value: "Next.js 16 · React 19 · Tailwind CSS v4" },
  { label: "Backend", value: "FastAPI · Pydantic v2 · SQLite" },
  { label: "Model layer", value: "OpenAI SDK · streaming · function calling" },
  { label: "Auth", value: "JWT · bcrypt · password reset tokens" },
];

const TIMELINE = [
  {
    step: "01",
    title: "A question arrives",
    body: "Typed in any language, optionally with a screenshot attached. The frontend validates the image locally before it leaves the browser.",
  },
  {
    step: "02",
    title: "Guardrails apply",
    body: "The server rejects client-supplied system roles and caps history length, so the e-commerce scope cannot be argued away.",
  },
  {
    step: "03",
    title: "The model reasons",
    body: "If the answer needs fresh facts, the agent calls its search tool, reads the result, and continues the same stream.",
  },
  {
    step: "04",
    title: "Tokens stream back",
    body: "The reply appears word by word in the customer's own language. No spinner, no waiting for a full paragraph.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <PageHeader
          eyebrow="About"
          title={
            <>
              A support agent that{" "}
              <span className="italic text-clay">knows its job</span> — and
              nothing else.
            </>
          }
          lead="Most AI chat widgets are a general-purpose model with a company logo on top. This one is deliberately narrow: it handles e-commerce support in any language, reads the screenshots customers actually send, and refuses everything else."
        />

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <h2 className="eyebrow">The problem</h2>
                <p className="mt-5 font-display text-3xl leading-snug text-ink">
                  Support queues are full of the same forty questions, asked in
                  twenty languages.
                </p>
              </div>
              <div className="space-y-5 text-base leading-relaxed text-ink-2">
                <p>
                  Where is my order. Can I return this. Does it ship to my
                  country. Why was my card declined. Is it in stock in medium.
                  These questions are repetitive, time-sensitive, and arrive
                  around the clock in whatever language the customer happens to
                  speak.
                </p>
                <p>
                  Hiring for that is expensive and hard to staff evenly. Routing
                  it to a general-purpose chatbot is worse: the moment a customer
                  asks it something off-topic, it happily obliges — and now your
                  storefront has an unsupervised assistant answering questions
                  you never approved.
                </p>
                <p className="text-ink">
                  So the interesting engineering problem is not{" "}
                  <em>can a model answer support questions</em>. It obviously
                  can. It is{" "}
                  <em>
                    how do you keep it inside a boundary you can defend to a
                    stakeholder
                  </em>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-rule bg-paper-2">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <h2 className="eyebrow">Design principles</h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2">
              {PRINCIPLES.map(({ Icon, title, body }) => (
                <article key={title} className="bg-card p-7 sm:p-9">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rule bg-paper text-clay">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-ink">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
              <div>
                <h2 className="eyebrow">How a message flows</h2>
                <ol className="mt-9 divide-y divide-rule border-y border-rule">
                  {TIMELINE.map(({ step, title, body }) => (
                    <li key={step} className="flex gap-5 py-6">
                      <span className="mt-0.5 font-mono text-xs text-clay">
                        {step}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-ink">
                          {title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                          {body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h2 className="eyebrow">Built with</h2>
                <dl className="mt-9 divide-y divide-rule border-y border-rule">
                  {STACK.map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <dt className="font-mono text-xs uppercase tracking-widest text-ink-3 sm:w-32 sm:shrink-0">
                        {label}
                      </dt>
                      <dd className="text-sm text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 rounded-2xl border border-rule bg-card p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rule bg-paper text-clay">
                    <BoltIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-ink">
                    Day 1 of 30
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">
                    This project opens a 30-day challenge to build and
                    open-source one enterprise-grade AI tool per day. Every
                    build ships with tests, real auth, and a UI you would put in
                    front of a paying customer.
                  </p>
                  <Link
                    href="/founder"
                    className="group mt-6 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                  >
                    Meet the founder
                    <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper-2">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
              Easier to try than to describe.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-2">
              Ask it something in your own language. Three questions free, no
              account needed.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                href="/chat"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                Open the chatbot
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-xl border border-rule-strong px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                Talk to a human
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
