"use client";

// Client-side session state: conversation history + guest query counter,
// persisted as local JSON in the browser (localStorage). No external DB.

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
  images?: string[];
}

export interface SessionState {
  guestQueryCount: number;
  isAuthenticated: boolean;
  messages: ChatMessage[];
}

const STORAGE_KEY = "mcsa.session.v1";

const parsedLimit = Number(process.env.NEXT_PUBLIC_FREE_QUERY_LIMIT);
export const FREE_QUERY_LIMIT =
  Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 3;

const EMPTY: SessionState = {
  guestQueryCount: 0,
  isAuthenticated: false,
  messages: [],
};

export function loadSession(): SessionState {
  if (typeof window === "undefined") return { ...EMPTY };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as Partial<SessionState>;
    return {
      guestQueryCount: parsed.guestQueryCount ?? 0,
      isAuthenticated: parsed.isAuthenticated ?? false,
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    };
  } catch {
    return { ...EMPTY };
  }
}

export function saveSession(state: SessionState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota / serialization errors.
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

// True when a guest has used up the free quota and must log in.
export function isGated(state: SessionState): boolean {
  return !state.isAuthenticated && state.guestQueryCount >= FREE_QUERY_LIMIT;
}
