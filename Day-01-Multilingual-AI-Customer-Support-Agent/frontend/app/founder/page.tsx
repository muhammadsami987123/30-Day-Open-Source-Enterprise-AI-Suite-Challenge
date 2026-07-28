import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRightIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PinIcon,
  XIcon,
} from "../components/icons";

export const metadata: Metadata = {
  title: "Founder",
  description:
    "Muhammad Sami — AI Agent Engineer and Full-Stack Developer from Karachi, founder of Marsa Empower and author of the 30-Day Open-Source Enterprise AI Suite Challenge.",
};

const STATS = [
  { value: "500+", label: "AI agents built" },
  { value: "50+", label: "Projects deployed" },
  { value: "7+", label: "E-commerce platforms" },
  { value: "30", label: "Day challenge, in progress" },
];

const SOCIALS = [
  {
    href: "https://github.com/muhammadsami987123",
    label: "GitHub",
    handle: "muhammadsami987123",
    Icon: GithubIcon,
  },
  {
    href: "https://www.linkedin.com/in/muhammad-sami--",
    label: "LinkedIn",
    handle: "muhammad-sami--",
    Icon: LinkedinIcon,
  },
  {
    href: "https://x.com/MSAMIWASEEM1",
    label: "X",
    handle: "@MSAMIWASEEM1",
    Icon: XIcon,
  },
];

const EXPERIENCE = [
  {
    period: "Jan 2026 — Present",
    role: "Founder",
    org: "Marsa Empower",
    body: "Building a digital platform to empower individuals, ideas and communities. Owns vision, strategy, platform development, brand and community growth.",
  },
  {
    period: "Jun 2025 — Present",
    role: "Founder",
    org: "CodePulse Innovations",
    body: "Launched FolioGenerator.com, a portfolio creation platform built full-stack from scratch — design, code, deployment and ongoing maintenance.",
  },
  {
    period: "Apr 2025 — May 2025",
    role: "Frontend Development Intern",
    org: "CodeAlpha",
    body: "Built responsive interfaces with a focus on UI/UX quality. Recognised for adaptability and delivery speed.",
  },
];

const SKILL_GROUPS = [
  {
    heading: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    heading: "Backend",
    items: ["Node.js", "Python", "Django", "FastAPI", "REST APIs"],
  },
  {
    heading: "AI & automation",
    items: [
      "OpenAI SDK",
      "LangChain",
      "CrewAI",
      "HuggingFace",
      "Chainlit",
      "n8n",
    ],
  },
  {
    heading: "Data & infra",
    items: ["PostgreSQL", "MySQL", "Sanity", "Docker", "AWS", "Vercel"],
  },
];

const CERTIFICATIONS = [
  "Prompt & Context Engineering",
  "Introduction to Model Context Protocol",
  "Model Context Protocol: Advanced Topics",
  "GIAIC — Certified Cloud Applied Generative AI Engineer",
  "PIAIC — Certified Cloud Applied Agentic-AI Engineer",
];

export default function FounderPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <header className="relative overflow-hidden border-b border-rule">
          <div
            className="grid-lines pointer-events-none absolute inset-0 opacity-50"
            aria-hidden="true"
          />
          <div
            className="halo pointer-events-none absolute -right-24 top-0 h-[26rem] w-[26rem]"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <p className="eyebrow animate-rise">Founder</p>
              <h1 className="animate-rise delay-1 mt-4 font-display text-5xl leading-[1.02] text-ink sm:text-7xl">
                Muhammad
                <br />
                <span className="italic text-clay">Sami</span>
              </h1>
              <p className="animate-rise delay-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
                AI Agent Engineer and Full-Stack Developer. Founder at Marsa
                Empower. Builds offline and cloud-enabled AI assistants,
                automation workflows and scalable web platforms.
              </p>

              <div className="animate-rise delay-3 mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-ink-3">
                <span className="inline-flex items-center gap-2">
                  <PinIcon className="h-4 w-4 text-clay" />
                  Karachi, Sindh, Pakistan
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-pine"
                    aria-hidden="true"
                  />
                  Available for new opportunities
                </span>
              </div>

              <div className="animate-rise delay-4 mt-9 flex flex-wrap gap-3">
                <a
                  href="https://muhammad-sami.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
                >
                  View portfolio
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://muhammad-sami-resume.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center rounded-xl border border-rule-strong px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  Read résumé
                </a>
              </div>
            </div>

            <div className="animate-rise delay-2 relative">
              <div className="rounded-3xl border border-rule bg-card p-8 shadow-[0_24px_70px_rgb(23_21_15/0.08)]">
                <p
                  className="font-display text-7xl leading-none text-clay"
                  aria-hidden="true"
                >
                  MS
                </p>
                <p className="mt-6 text-sm leading-relaxed text-ink-2">
                  &ldquo;I want AI agents to feel less like demos and more like
                  colleagues — narrow, reliable, and genuinely useful on the
                  first try.&rdquo;
                </p>
                <div className="mt-7 space-y-2 border-t border-rule pt-6">
                  {SOCIALS.map(({ href, label, handle, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-center gap-3 rounded-lg px-1 text-sm text-ink-2 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="font-mono text-xs">{handle}</span>
                      <ArrowRightIcon className="ml-auto h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="border-b border-rule bg-paper-2">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden border-x border-rule bg-rule lg:grid-cols-4">
            {STATS.map(({ value, label }) => (
              <div key={label} className="bg-paper-2 px-6 py-10 text-center">
                <p className="font-display text-4xl text-ink sm:text-5xl">
                  {value}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink-3">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <h2 className="eyebrow">Currently</h2>
                <p className="mt-5 font-display text-3xl leading-snug text-ink">
                  Three challenges running at once.
                </p>
              </div>
              <div className="space-y-6">
                {[
                  {
                    title: "30-Day Open-Source Enterprise AI Suite",
                    body: "One production-grade, open-source AI tool per day for thirty days. This multilingual support agent is Day 1.",
                  },
                  {
                    title: "100 Days of AI Agents",
                    body: "A new agent every day — study planners, content automation, workflow bots and offline assistants.",
                  },
                  {
                    title: "Offline Jarvis-style assistant",
                    body: "A local AI agent that controls applications and workflows without an internet connection.",
                  },
                ].map(({ title, body }) => (
                  <article
                    key={title}
                    className="rounded-2xl border border-rule bg-card p-7"
                  >
                    <h3 className="font-display text-2xl text-ink">{title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                      {body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-rule bg-paper-2">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <h2 className="eyebrow">Experience</h2>
            <ol className="mt-9 divide-y divide-rule border-y border-rule">
              {EXPERIENCE.map(({ period, role, org, body }) => (
                <li
                  key={`${org}-${period}`}
                  className="grid gap-2 py-7 sm:grid-cols-[11rem_1fr] sm:gap-8"
                >
                  <p className="font-mono text-xs uppercase tracking-widest text-ink-3">
                    {period}
                  </p>
                  <div>
                    <h3 className="font-display text-2xl text-ink">
                      {role}
                      <span className="text-clay"> · {org}</span>
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <h2 className="eyebrow">Stack</h2>
                <div className="mt-9 space-y-7">
                  {SKILL_GROUPS.map(({ heading, items }) => (
                    <div key={heading}>
                      <h3 className="font-mono text-xs uppercase tracking-widest text-ink-3">
                        {heading}
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-rule bg-card px-3.5 py-1.5 text-sm text-ink-2"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="eyebrow">Certifications</h2>
                <ul className="mt-9 divide-y divide-rule border-y border-rule">
                  {CERTIFICATIONS.map((certification) => (
                    <li
                      key={certification}
                      className="py-4 text-sm leading-relaxed text-ink-2"
                    >
                      {certification}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-ink-3">
                  Studying at GIAIC (Feb 2024 — Oct 2026) and PIAIC (Aug 2024 —
                  Apr 2026), Karachi.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper-2">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
              Building something similar?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-2">
              Open to freelance work, collaborations and conversations about AI
              agents in production.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                Get in touch
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href="mailto:m.samiwaseem1234@gmail.com"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-rule-strong px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                <MailIcon className="h-4 w-4" />
                Email directly
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
