"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ChatDemo from "./components/ChatDemo";
import LoginModal from "./components/LoginModal";
import Footer from "./components/Footer";
import {
  type SessionState,
  loadSession,
  saveSession,
  clearSession,
} from "./lib/session";

const INITIAL: SessionState = {
  guestQueryCount: 0,
  isAuthenticated: false,
  messages: [],
};

export default function Home() {
  const [session, setSession] = useState<SessionState>(INITIAL);
  const [hydrated, setHydrated] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  // Load persisted session on mount (client-only).
  useEffect(() => {
    setSession(loadSession());
    setHydrated(true);
  }, []);

  // Persist whenever session changes (after hydration).
  useEffect(() => {
    if (hydrated) saveSession(session);
  }, [session, hydrated]);

  function handleAuthenticated() {
    setSession((s) => ({ ...s, isAuthenticated: true }));
    setLoginOpen(false);
  }

  function handleLogout() {
    clearSession();
    setSession(INITIAL);
  }

  return (
    <>
      <Navbar
        isAuthenticated={session.isAuthenticated}
        onLoginClick={() => setLoginOpen(true)}
        onLogoutClick={handleLogout}
      />

      <main className="flex-1">
        <Hero />
        <ChatDemo
          session={session}
          onSessionChange={setSession}
          onGated={() => setLoginOpen(true)}
        />
        <Features />
      </main>

      <Footer />

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onAuthenticated={handleAuthenticated}
      />
    </>
  );
}
