"use client";

import Link from "next/link";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ChatDemo from "./components/ChatDemo";
import Testimonials from "./components/Testimonials";
import ApiIntegration from "./components/ApiIntegration";
import Footer from "./components/Footer";
import { useChatSession } from "./lib/useChatSession";
import { ArrowRightIcon } from "./components/icons";

export default function Home() {
  const { session, setSession } = useChatSession();

  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <ChatDemo session={session} onSessionChange={setSession} />
        <Features />
        <HowItWorks />
        <Testimonials />
        <ApiIntegration />

        <section className="border-t border-rule bg-paper-2">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-6xl">
              Give your shoppers someone to{" "}
              <span className="italic text-clay">ask</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
              Build your assistant, test it against the questions your customers
              actually send, and embed it when you are happy. Free to start.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link
                href="/auth/signup"
                className="group inline-flex h-13 items-center gap-2 rounded-xl bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                Create a free account
                <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-13 items-center rounded-xl border border-rule-strong bg-card px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                See pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
