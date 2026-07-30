import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ArrowRightIcon } from "./components/icons";

const SUGGESTIONS = [
  { href: "/", label: "Home", detail: "What the assistant does, and a live demo." },
  { href: "/dashboard", label: "Workspace", detail: "The chat surface and prompt library." },
  { href: "/pricing", label: "Pricing", detail: "Plans, limits and the comparison table." },
  { href: "/integrations", label: "Integrations", detail: "Embed snippet and API reference." },
  { href: "/about", label: "About", detail: "How this project is built and why." },
  { href: "/contact", label: "Contact", detail: "Email, phone and a short form." },
];

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <section className="relative overflow-hidden border-b border-rule bg-paper-2">
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
            <p className="font-mono text-xs uppercase tracking-widest text-clay">
              Error 404
            </p>
            <h1 className="mt-5 font-display text-5xl leading-tight text-ink sm:text-6xl">
              That page isn&apos;t{" "}
              <span className="italic text-clay">in stock</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-2">
              The link may be out of date, or the address may have a typo. Here is
              everything that does exist.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                Back to home
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-xl border border-rule-strong px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                Report a broken link
              </Link>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            <h2 className="eyebrow">Try one of these</h2>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
              {SUGGESTIONS.map(({ href, label, detail }) => (
                <li key={href} className="bg-card">
                  <Link
                    href={href}
                    className="flex h-full flex-col p-7 transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-clay"
                  >
                    <span className="flex items-center gap-2 text-base font-semibold text-ink">
                      {label}
                      <ArrowRightIcon className="h-3.5 w-3.5 text-clay" />
                    </span>
                    <span className="mt-1.5 text-sm leading-relaxed text-ink-2">
                      {detail}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
