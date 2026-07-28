import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import ContactForm from "../components/ContactForm";
import {
  ArrowRightIcon,
  ChatIcon,
  GithubIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "../components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the team behind the multilingual AI customer support agent — email, phone, GitHub issues, or the agent itself.",
};

const CHANNELS = [
  {
    Icon: MailIcon,
    label: "Email",
    value: "m.samiwaseem1234@gmail.com",
    href: "mailto:m.samiwaseem1234@gmail.com",
    note: "Best for anything detailed. Replies within a day or two.",
  },
  {
    Icon: PhoneIcon,
    label: "Phone",
    value: "+92 347 7286878",
    href: "tel:+923477286878",
    note: "Karachi hours, roughly 10:00–19:00 PKT.",
  },
  {
    Icon: GithubIcon,
    label: "GitHub",
    value: "muhammadsami987123",
    href: "https://github.com/muhammadsami987123",
    note: "Bugs and feature requests are welcome as issues.",
  },
];

const FAQS = [
  {
    q: "Is the agent free to use?",
    a: "Guests get three questions with no account. Signing up removes the limit — there is no payment step in this build.",
  },
  {
    q: "Which languages does it support?",
    a: "Any language the underlying model handles. It detects the language of your question and replies in the same one, with no setting to change.",
  },
  {
    q: "Will it answer questions outside e-commerce?",
    a: "No. The system prompt scopes it to orders, shipping, returns, payments and products, and the API rejects attempts to override that scope.",
  },
  {
    q: "Can I self-host it?",
    a: "Yes. The whole stack is open source — clone the repository, add an OpenAI key and a JWT secret, and run the FastAPI backend alongside the Next.js frontend.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <PageHeader
          eyebrow="Contact"
          title={
            <>
              Questions, bugs, or{" "}
              <span className="italic text-clay">an idea</span> worth building?
            </>
          }
          lead="The support agent handles customer questions. For everything else — integrations, bug reports, freelance work — a human reads this inbox."
        />

        <section className="border-b border-rule">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="eyebrow">Send a message</h2>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>

            <div>
              <h2 className="eyebrow">Direct channels</h2>
              <ul className="mt-7 space-y-3">
                {CHANNELS.map(({ Icon, label, value, href, note }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex gap-4 rounded-2xl border border-rule bg-card p-5 transition hover:border-rule-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rule bg-paper text-clay">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-xs uppercase tracking-widest text-ink-3">
                          {label}
                        </span>
                        <span className="mt-1 block truncate text-sm font-semibold text-ink transition group-hover:text-clay">
                          {value}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-ink-3">
                          {note}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-rule bg-paper-2 p-6">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-3">
                  <PinIcon className="h-4 w-4 text-clay" />
                  Based in
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                  Karachi, Sindh, Pakistan — UTC+5. Remote-first, working with
                  clients across time zones.
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-rule bg-card p-6">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-3">
                  <ChatIcon className="h-4 w-4 text-clay" />
                  Faster route
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                  If your question is about an order, shipping, a return or a
                  product, the agent answers instantly.
                </p>
                <Link
                  href="/chat"
                  className="group mt-4 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  Ask the agent instead
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper-2">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 className="eyebrow">Before you write</h2>
                <p className="mt-5 font-display text-3xl leading-snug text-ink">
                  The four things people ask most.
                </p>
              </div>
              <dl className="divide-y divide-rule border-y border-rule">
                {FAQS.map(({ q, a }) => (
                  <div key={q} className="py-6">
                    <dt className="text-base font-semibold text-ink">{q}</dt>
                    <dd className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">
                      {a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
