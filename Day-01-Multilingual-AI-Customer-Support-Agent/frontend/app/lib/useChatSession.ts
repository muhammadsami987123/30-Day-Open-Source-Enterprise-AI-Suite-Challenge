"use client";

import { startTransition, useEffect, useState } from "react";
import { type SessionState, loadSession, saveSession } from "./session";
import { isAuthenticated as authIsAuthenticated, loadAuth } from "./auth";

const INITIAL: SessionState = {
  guestQueryCount: 0,
  isAuthenticated: false,
  messages: [],
};

/**
 * Chat session state backed by localStorage. Starts from INITIAL so the server
 * and first client render agree, then hydrates once mounted.
 */
export function useChatSession() {
  const [session, setSession] = useState<SessionState>(INITIAL);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const auth = loadAuth();
    const stored = loadSession();
    startTransition(() => {
      setSession({ ...stored, isAuthenticated: authIsAuthenticated(auth) });
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (hydrated) saveSession(session);
  }, [session, hydrated]);

  return { session, setSession, hydrated };
}
