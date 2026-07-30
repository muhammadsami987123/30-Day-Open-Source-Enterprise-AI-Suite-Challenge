import Link from "next/link";
import { ArrowRightIcon } from "./icons";

const STEPS = [
  {
    step: "01",
    title: "Create an account",
    body: "Email and password, nothing else. You land in the workspace with the assistant already running.",
  },
  {
    step: "02",
    title: "Test it against real questions",
    body: "Open a prompt from the library or type your own — in any language. Attach a screenshot to see how it handles images.",
  },
  {
    step: "03",
    title: "Shape the behaviour",
    body: "Add your policies, tone of voice and catalogue context so answers cite your actual products and return window.",
  },
  {
    step: "04",
    title: "Embed on your store",
    body: "Copy one script tag into your template, or call the streaming API directly if you want to build your own widget.",
  },
];

const TESTS = [
  "Ask the same question in three languages and compare the replies",
  "Attach a blurry screenshot and check it asks for a clearer one",
  "Try to talk it off-topic and confirm it declines",
  "Request a product you don't stock and watch the recovery flow",
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-t border-rule py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
              Live on your store in an{" "}
              <span className="italic text-clay">afternoon</span>
            </h2>

            <ol className="mt-11 divide-y divide-rule border-y border-rule">
              {STEPS.map(({ step, title, body }) => (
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

          <div className="lg:pt-24">
            <div className="rounded-2xl border border-rule bg-paper-2 p-8">
              <p className="eyebrow">How to test it properly</p>
              <h3 className="mt-4 font-display text-3xl leading-snug text-ink">
                Try to break it before your customers do.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">
                A demo that only answers the happy path tells you nothing. These
                four checks surface the failure modes that actually matter in
                production.
              </p>

              <ul className="mt-7 space-y-3">
                {TESTS.map((test, index) => (
                  <li
                    key={test}
                    className="flex gap-3.5 rounded-xl border border-rule bg-card px-4 py-3.5"
                  >
                    <span className="mt-0.5 font-mono text-xs text-clay">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-ink-2">
                      {test}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/auth/signup"
                className="group mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                Open the workspace
                <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
