import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import {
  ArrowRightIcon,
  CheckIcon,
  LockIcon,
  ShieldIcon,
} from "../components/icons";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How the AI shopping assistant handles credentials, prompt injection, uploads and secrets.",
};

const CONTROLS = [
  {
    heading: "Credentials",
    items: [
      "Passwords are hashed with bcrypt and never logged in readable form.",
      "Sessions use signed JWTs with a configurable expiry.",
      "There is no hardcoded fallback secret — an unset JWT_SECRET generates an ephemeral one and emits a startup warning rather than shipping a known key.",
      "Password reset tokens are single-use and expire; using one invalidates it.",
    ],
  },
  {
    heading: "Prompt injection",
    items: [
      "The system prompt lives server-side and is never sent to the browser.",
      "The API accepts only 'user' and 'assistant' roles — a client-supplied 'system' message is rejected with 422, so the commerce scope cannot be overwritten.",
      "Conversation history is capped at 40 messages and 8,000 characters per message, limiting context-stuffing attacks.",
    ],
  },
  {
    heading: "Uploads",
    items: [
      "Only PNG and JPG are accepted, checked against a MIME allowlist rather than the file extension.",
      "Files are capped at 2 MB and validated before they reach the model.",
      "Malformed or empty base64 payloads are rejected with a 400 rather than passed through.",
      "Images are not retained on the server after the reply is generated.",
    ],
  },
  {
    heading: "Data handling",
    items: [
      "Conversation transcripts stay in the shopper's browser, not in our database.",
      "The account database stores only an email address, a password hash and timestamps.",
      "No advertising or analytics trackers are loaded.",
    ],
  },
];

const HONEST = [
  "This is a demo project, not a SOC 2 certified service. There is no third-party audit.",
  "Messages and images are sent to OpenAI to generate replies, under their terms.",
  "The reference deployment uses SQLite — use a managed database if you self-host at scale.",
  "Rate limiting and abuse detection are minimal; add your own if you expose this publicly.",
];

export default function SecurityPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <PageHeader
          eyebrow="Security"
          title={
            <>
              What we actually{" "}
              <span className="italic text-clay">do</span> — and what we
              don&apos;t.
            </>
          }
          lead="Concrete controls rather than reassuring adjectives, plus an honest list of the gaps you should know about before deploying this in production."
        />

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-10 sm:grid-cols-2">
              {CONTROLS.map(({ heading, items }) => (
                <article
                  key={heading}
                  className="rounded-2xl border border-rule bg-card p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rule bg-paper text-clay">
                    <ShieldIcon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl text-ink">
                    {heading}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-2"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-pine-tint text-pine">
                          <CheckIcon className="h-2.5 w-2.5" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-rule bg-paper-2">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 className="eyebrow">Known limitations</h2>
                <p className="mt-5 font-display text-3xl leading-snug text-ink">
                  The parts a security review would flag.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-2">
                  Stating these plainly is more useful than a compliance badge
                  this project has not earned.
                </p>
              </div>
              <ul className="divide-y divide-rule border-y border-rule">
                {HONEST.map((item) => (
                  <li
                    key={item}
                    className="py-5 text-sm leading-relaxed text-ink-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-rule bg-card text-clay">
              <LockIcon className="h-5 w-5" />
            </span>
            <h2 className="mt-7 font-display text-4xl leading-tight text-ink sm:text-5xl">
              Found a vulnerability?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-2">
              Report it privately by email before disclosing publicly. Security
              reports are welcome and will be credited.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:m.samiwaseem1234@gmail.com"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                Report privately
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <Link
                href="/privacy"
                className="inline-flex h-12 items-center rounded-xl border border-rule-strong px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                Read the privacy policy
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
