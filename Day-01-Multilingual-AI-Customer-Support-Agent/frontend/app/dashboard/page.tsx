"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AuthGuard from "../components/AuthGuard";
import ChatPanel from "../components/ChatPanel";
import PromptLibrary from "../components/PromptLibrary";
import { useChatSession } from "../lib/useChatSession";
import { CAPABILITIES, TRAINING_STEPS } from "../lib/prompts";
import { ArrowRightIcon, BoltIcon, CheckIcon } from "../components/icons";

export default function DashboardPage() {
  return <AuthGuard>{(auth) => <Workspace name={auth.user?.name} />}</AuthGuard>;
}

function Workspace({ name }: { name?: string }) {
  const { session, setSession } = useChatSession();
  const [draft, setDraft] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);

  function handleReuse(prompt: string) {
    setDraft(prompt);
    chatRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const firstName = name?.trim().split(/\s+/)[0];

  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <div className="border-b border-rule bg-paper-2">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6 py-10">
            <div>
              <p className="eyebrow inline-flex items-center gap-2">
                <BoltIcon className="h-3.5 w-3.5 text-clay" />
                Assistant workspace
              </p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
                {firstName ? `Welcome back, ${firstName}` : "Your workspace"}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-2">
                Test your shopping assistant, reuse a prompt from the library,
                and review exactly what it has been trained to do.
              </p>
            </div>
            <Link
              href="/integrations"
              className="group inline-flex h-12 items-center gap-2 rounded-xl border border-rule-strong px-5 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              Get the embed snippet
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-6xl space-y-10 px-6 py-12">
          <PromptLibrary onReuse={handleReuse} />

          <div ref={chatRef} className="grid gap-8 scroll-mt-24 lg:grid-cols-[1fr_20rem]">
            <div>
              <h2 className="eyebrow mb-5">Test console</h2>
              <ChatPanel
                session={session}
                onSessionChange={setSession}
                onGated={() => undefined}
                heightClass="h-[34rem]"
                value={draft}
                onValueChange={setDraft}
              />
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border border-rule bg-card p-6">
                <h2 className="eyebrow">How it was trained</h2>
                <ol className="mt-5 space-y-5">
                  {TRAINING_STEPS.map(({ step, title, body }) => (
                    <li key={step} className="flex gap-3.5">
                      <span className="mt-0.5 font-mono text-xs text-clay">
                        {step}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">
                          {title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-2">
                          {body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-rule bg-paper-2 p-6">
                <h2 className="eyebrow">Capabilities</h2>
                <ul className="mt-5 space-y-4">
                  {CAPABILITIES.map(({ title, body, status }) => (
                    <li key={title}>
                      <div className="flex items-start gap-2">
                        {status === "Live" ? (
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-pine-tint text-pine">
                            <CheckIcon className="h-2.5 w-2.5" />
                          </span>
                        ) : (
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rule-strong"
                            aria-hidden="true"
                          />
                        )}
                        <h3 className="text-sm font-semibold text-ink">
                          {title}
                          {status === "Planned" && (
                            <span className="ml-2 rounded-full border border-rule-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-3">
                              Planned
                            </span>
                          )}
                        </h3>
                      </div>
                      <p className="mt-1 pl-6 text-xs leading-relaxed text-ink-2">
                        {body}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
