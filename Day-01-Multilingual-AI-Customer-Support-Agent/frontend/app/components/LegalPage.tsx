import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";

export interface LegalSection {
  id: string;
  heading: string;
  body: React.ReactNode;
}

export default function LegalPage({
  eyebrow,
  title,
  lead,
  updated,
  sections,
  related,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  updated: string;
  sections: LegalSection[];
  related: { href: string; label: string };
}) {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <PageHeader eyebrow={eyebrow} title={title} lead={lead} />

        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="eyebrow">On this page</h2>
            <ol className="mt-4 space-y-1">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex min-h-11 items-center gap-3 rounded text-sm text-ink-2 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                  >
                    <span className="font-mono text-xs text-ink-3">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>

            <p className="mt-7 border-t border-rule pt-5 font-mono text-xs text-ink-3">
              Last updated {updated}
            </p>
          </nav>

          <div className="max-w-2xl">
            <p className="rounded-2xl border border-rule bg-paper-2 px-5 py-4 text-sm leading-relaxed text-ink-2">
              Written in plain language for a demo project. It is not legal
              advice — if you deploy this commercially, have a lawyer review your
              own terms.
            </p>

            <div className="mt-10 space-y-12">
              {sections.map((section, index) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <p className="font-mono text-xs text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 font-display text-3xl leading-snug text-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-2 [&_a]:rounded [&_a]:text-ink [&_a]:underline [&_a]:decoration-clay [&_a]:decoration-2 [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-8 text-sm">
              <Link
                href={related.href}
                className="rounded font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                {related.label}
              </Link>
              <Link
                href="/contact"
                className="rounded text-ink-2 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                Ask a question about this
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
