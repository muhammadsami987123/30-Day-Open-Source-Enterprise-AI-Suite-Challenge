"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import { COMPARISON, PLANS } from "../lib/plans";
import { ArrowRightIcon, CheckIcon } from "../components/icons";

const FAQS = [
  {
    q: "What counts as a conversation?",
    a: "One shopper session, however many messages it contains. A customer who asks six follow-up questions still counts once.",
  },
  {
    q: "What happens if I go over the limit?",
    a: "The assistant keeps answering. We email you, and you can upgrade or let it settle — we do not cut off your storefront mid-month.",
  },
  {
    q: "Can I self-host instead?",
    a: "Yes. The project is open source. Self-hosting means your own OpenAI key and infrastructure, with no plan limits and no fee to us.",
  },
  {
    q: "Do you offer refunds?",
    a: "Cancel any time and the current period is refunded pro rata. See the refund policy for the details.",
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <PageHeader
          eyebrow="Pricing"
          title={
            <>
              Priced per store, not per{" "}
              <span className="italic text-clay">seat</span>.
            </>
          }
          lead="Start free and stay free until support volume actually justifies paying. Every plan answers in every language."
        />

        <section className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
            <div className="flex justify-center">
              <div
                className="inline-flex items-center gap-1 rounded-full border border-rule bg-card p-1"
                role="group"
                aria-label="Billing period"
              >
                <button
                  type="button"
                  onClick={() => setYearly(false)}
                  aria-pressed={!yearly}
                  className={`min-h-11 rounded-full px-5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${
                    yearly ? "text-ink-2 hover:text-ink" : "bg-ink text-paper"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setYearly(true)}
                  aria-pressed={yearly}
                  className={`min-h-11 rounded-full px-5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${
                    yearly ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  Yearly
                  <span
                    className={`ml-2 font-mono text-xs ${
                      yearly ? "text-paper/70" : "text-clay"
                    }`}
                  >
                    −17%
                  </span>
                </button>
              </div>
            </div>

            <ul className="mt-12 grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => {
                const price = yearly ? plan.yearly : plan.monthly;
                const isFree = price === 0;
                return (
                  <li
                    key={plan.id}
                    className={`relative flex flex-col rounded-2xl border p-8 ${
                      plan.highlight
                        ? "border-ink bg-card shadow-[0_24px_70px_rgb(23_21_15/0.10)]"
                        : "border-rule bg-card"
                    }`}
                  >
                    {plan.highlight && (
                      <span className="absolute -top-3 left-8 rounded-full bg-clay px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper">
                        Most popular
                      </span>
                    )}

                    <h2 className="font-display text-3xl text-ink">
                      {plan.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">
                      {plan.tagline}
                    </p>

                    <p className="mt-7 flex items-baseline gap-1.5">
                      <span className="font-display text-5xl text-ink">
                        {isFree ? "Free" : `$${price}`}
                      </span>
                      {!isFree && (
                        <span className="font-mono text-xs text-ink-3">
                          / {yearly ? "year" : "month"}
                        </span>
                      )}
                    </p>

                    <Link
                      href={
                        isFree
                          ? "/auth/signup"
                          : `/payment?plan=${plan.id}&period=${
                              yearly ? "yearly" : "monthly"
                            }`
                      }
                      className={`mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 ${
                        plan.highlight
                          ? "bg-ink text-paper hover:bg-clay"
                          : "border border-rule-strong text-ink hover:border-ink"
                      }`}
                    >
                      {plan.cta}
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>

                    <ul className="mt-8 space-y-3 border-t border-rule pt-7">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-2"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-pine-tint text-pine">
                            <CheckIcon className="h-2.5 w-2.5" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 text-center text-xs text-ink-3">
              Prices are illustrative for this open-source demo — no payment
              processor is connected.
            </p>
          </div>
        </section>

        <section className="border-b border-rule bg-paper-2">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <h2 className="eyebrow">Compare plans</h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <caption className="sr-only">
                  Feature comparison across the Starter, Growth and Scale plans
                </caption>
                <thead>
                  <tr className="border-b border-rule-strong">
                    <th
                      scope="col"
                      className="py-4 pr-4 font-mono text-xs uppercase tracking-widest text-ink-3"
                    >
                      Feature
                    </th>
                    {PLANS.map((plan) => (
                      <th
                        key={plan.id}
                        scope="col"
                        className="py-4 pr-4 font-display text-xl text-ink"
                      >
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.feature} className="border-b border-rule">
                      <th
                        scope="row"
                        className="py-4 pr-4 text-sm font-medium text-ink"
                      >
                        {row.feature}
                      </th>
                      {[row.starter, row.growth, row.scale].map(
                        (value, index) => (
                          <td
                            key={index}
                            className="py-4 pr-4 text-sm tabular-nums text-ink-2"
                          >
                            {value === "—" ? (
                              <span className="text-ink-3" aria-label="Not included">
                                —
                              </span>
                            ) : (
                              value
                            )}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 className="eyebrow">Billing questions</h2>
                <p className="mt-5 font-display text-3xl leading-snug text-ink">
                  The things people check before paying.
                </p>
                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  Ask something else
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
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
