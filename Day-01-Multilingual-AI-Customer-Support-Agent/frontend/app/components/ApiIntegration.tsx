import Link from "next/link";
import CodeTabs from "./CodeTabs";
import { INTEGRATION_SAMPLES } from "../lib/snippets";
import { ArrowRightIcon, BoltIcon, DocIcon, ShieldIcon } from "./icons";

const NOTES = [
  {
    Icon: BoltIcon,
    title: "Streaming, not polling",
    body: "The chat endpoint returns a token stream, so the first words render in well under a second. No job IDs to poll.",
  },
  {
    Icon: DocIcon,
    title: "Two endpoints total",
    body: "POST /api/chat for the conversation and POST /api/upload for images. That is the whole surface area.",
  },
  {
    Icon: ShieldIcon,
    title: "Server-side guardrails",
    body: "The system prompt never leaves the server, and the API rejects a client-supplied system role — the scope holds even against a hostile client.",
  },
];

export default function ApiIntegration() {
  return (
    <section
      id="api"
      className="scroll-mt-24 border-t border-rule py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="eyebrow">API &amp; integration</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
              One script tag, or{" "}
              <span className="italic text-clay">full control</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-2">
              Drop the widget onto your storefront and you are done. If you would
              rather own the interface, the same assistant is a streaming HTTP
              endpoint you can call from anything.
            </p>

            <ul className="mt-9 space-y-5">
              {NOTES.map(({ Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rule bg-card text-clay">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-2">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/integrations"
              className="group mt-9 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              Read the integration guide
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>

          <CodeTabs
            samples={INTEGRATION_SAMPLES}
            label="Integration examples by platform"
          />
        </div>
      </div>
    </section>
  );
}
