"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type SessionState } from "../lib/session";
import { ArrowRightIcon } from "./icons";
import ChatPanel from "./ChatPanel";

interface ChatDemoProps {
  session: SessionState;
  onSessionChange: (next: SessionState) => void;
}

export default function ChatDemo({
  session,
  onSessionChange,
}: ChatDemoProps) {
  const router = useRouter();

  return (
    <section id="demo" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Live demo</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
              Try it as a shopper
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-2">
              Three questions free, no account. Write in any language, or attach
              a screenshot.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="group inline-flex items-center gap-1.5 rounded text-sm font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            Open the workspace
            <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ChatPanel
          session={session}
          onSessionChange={onSessionChange}
          onGated={() => router.push("/auth/login")}
        />
      </div>
    </section>
  );
}
