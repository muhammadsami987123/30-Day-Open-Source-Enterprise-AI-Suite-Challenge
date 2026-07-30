import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import CodeTabs from "../components/CodeTabs";
import { INTEGRATION_SAMPLES } from "../lib/snippets";
import {
  ArrowRightIcon,
  BoltIcon,
  CartIcon,
  DocIcon,
  GlobeIcon,
  ImageIcon,
  ShieldIcon,
} from "../components/icons";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Embed the AI shopping assistant with one script tag, or call the streaming chat API directly from any stack.",
};

const PLATFORMS = [
  {
    name: "Shopify",
    note: "Add the script to theme.liquid before the closing body tag.",
    status: "Snippet",
  },
  {
    name: "WooCommerce",
    note: "Drop it into your child theme's footer.php or a code-snippets plugin.",
    status: "Snippet",
  },
  {
    name: "Next.js / React",
    note: "Render the script with next/script, or call the API and build your own UI.",
    status: "Snippet or API",
  },
  {
    name: "Magento",
    note: "Add via Content → Design → Configuration → HTML Head.",
    status: "Snippet",
  },
  {
    name: "Custom stack",
    note: "Two HTTP endpoints, streaming responses. No SDK required.",
    status: "API",
  },
  {
    name: "Self-hosted",
    note: "Clone the repository and run the FastAPI backend with your own key.",
    status: "Open source",
  },
];

const ENDPOINTS = [
  {
    method: "POST",
    path: "/api/chat",
    body: "Accepts a messages array of user and assistant turns, each with optional base64 image data URLs. Returns a streamed text response. Rejects a client-supplied system role with 422, and caps history at 40 messages and 8,000 characters per message.",
  },
  {
    method: "POST",
    path: "/api/upload",
    body: "Accepts a single PNG or JPG under 2 MB as multipart form data. Returns a validated data URL to pass back in the images array of a chat message.",
  },
];

const OPTIONS = [
  {
    attribute: "data-store",
    detail: "Your store identifier. Required.",
  },
  {
    attribute: "data-position",
    detail: "bottom-right (default) or bottom-left.",
  },
  {
    attribute: "data-greeting",
    detail: "Opening line shown before the shopper types.",
  },
  {
    attribute: "data-locale",
    detail: "Optional hint. Omit it and the assistant detects the language.",
  },
];

const CAPS = [
  {
    Icon: GlobeIcon,
    title: "Language detection",
    body: "No locale wiring needed. The reply matches the language of the question.",
  },
  {
    Icon: ImageIcon,
    title: "Image input",
    body: "Upload first, then reference the returned data URL in your chat request.",
  },
  {
    Icon: BoltIcon,
    title: "Token streaming",
    body: "Read the response body as a stream so the first words render immediately.",
  },
  {
    Icon: ShieldIcon,
    title: "Server-side prompt",
    body: "Scope and tone live on your server, out of reach of the browser.",
  },
];

export default function IntegrationsPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <PageHeader
          eyebrow="Integrations"
          title={
            <>
              Two endpoints. One{" "}
              <span className="italic text-clay">script tag</span>.
            </>
          }
          lead="Embed the widget on any storefront, or skip it entirely and call the streaming API from your own interface."
        />

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div className="lg:sticky lg:top-24">
                <h2 className="eyebrow">Copy and paste</h2>
                <p className="mt-5 font-display text-3xl leading-snug text-ink">
                  Pick the shape that fits your stack.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-2">
                  The widget is the fastest route. The REST examples show the same
                  assistant driven directly, which is what you want if you are
                  building a custom surface or a mobile app.
                </p>
                <ul className="mt-8 space-y-4">
                  {CAPS.map(({ Icon, title, body }) => (
                    <li key={title} className="flex gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rule bg-card text-clay">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">
                          {title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-2">
                          {body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <CodeTabs
                  samples={INTEGRATION_SAMPLES}
                  label="Integration examples by platform"
                />

                <h3 className="eyebrow mt-12">Widget attributes</h3>
                <dl className="mt-5 divide-y divide-rule border-y border-rule">
                  {OPTIONS.map(({ attribute, detail }) => (
                    <div
                      key={attribute}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <dt className="font-mono text-xs text-clay sm:w-40 sm:shrink-0">
                        {attribute}
                      </dt>
                      <dd className="text-sm leading-relaxed text-ink-2">
                        {detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-rule bg-paper-2">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <h2 className="eyebrow">API reference</h2>
            <p className="mt-5 max-w-2xl font-display text-3xl leading-snug text-ink">
              The entire surface area, in two rows.
            </p>

            <ul className="mt-10 space-y-4">
              {ENDPOINTS.map(({ method, path, body }) => (
                <li
                  key={path}
                  className="rounded-2xl border border-rule bg-card p-7"
                >
                  <p className="flex flex-wrap items-center gap-3">
                    <span className="rounded-lg bg-ink px-2.5 py-1 font-mono text-xs text-paper">
                      {method}
                    </span>
                    <code className="font-mono text-sm text-ink">{path}</code>
                  </p>
                  <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-ink-2">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <h2 className="eyebrow">Platforms</h2>
            <ul className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
              {PLATFORMS.map(({ name, note, status }) => (
                <li key={name} className="bg-card p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rule bg-paper text-clay">
                      <CartIcon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-rule-strong px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-3">
                      {status}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-ink">
                    {name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                    {note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-paper-2">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-rule bg-card text-clay">
              <DocIcon className="h-5 w-5" />
            </span>
            <h2 className="mt-7 font-display text-4xl leading-tight text-ink sm:text-5xl">
              Prefer to read the source?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-2">
              The whole platform is open source — backend, frontend and prompts.
              Clone it, add your own key, and run it wherever you like.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="https://github.com/muhammadsami987123"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                View on GitHub
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-xl border border-rule-strong px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                Ask an integration question
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
