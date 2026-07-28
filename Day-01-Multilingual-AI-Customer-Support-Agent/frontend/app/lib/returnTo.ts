"use client";

// Where to send the user after they sign in. Stored in sessionStorage rather
// than a query string so the redirect target can never be set by a third party
// linking to /auth/login?next=https://evil.example.
const KEY = "mcsa.returnTo";

export function rememberReturnTo(path: string): void {
  if (typeof window === "undefined") return;
  // Only same-origin absolute paths — never a full URL or protocol-relative one.
  if (!path.startsWith("/") || path.startsWith("//")) return;
  window.sessionStorage.setItem(KEY, path);
}

export function consumeReturnTo(fallback = "/dashboard"): string {
  if (typeof window === "undefined") return fallback;
  const stored = window.sessionStorage.getItem(KEY);
  window.sessionStorage.removeItem(KEY);
  if (!stored || !stored.startsWith("/") || stored.startsWith("//")) {
    return fallback;
  }
  return stored;
}
