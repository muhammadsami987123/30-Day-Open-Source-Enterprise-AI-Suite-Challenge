"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ChatDemo from "./components/ChatDemo";
import Footer from "./components/Footer";
import { useChatSession } from "./lib/useChatSession";

export default function Home() {
  const { session, setSession } = useChatSession();

  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <ChatDemo session={session} onSessionChange={setSession} />
        <Features />
      </main>
      <Footer />
    </>
  );
}
