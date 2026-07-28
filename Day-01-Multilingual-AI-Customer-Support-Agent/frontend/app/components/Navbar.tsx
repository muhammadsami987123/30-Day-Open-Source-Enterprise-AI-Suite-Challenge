"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  type AuthState,
  clearAuth,
  isAuthenticated as authIsAuthenticated,
  loadAuth,
} from "../lib/auth";
import { clearSession } from "../lib/session";
import { CloseIcon, MenuIcon } from "./icons";

const LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/integrations", label: "Integrations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [auth, setAuth] = useState<AuthState>({ accessToken: null, user: null });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setAuth(loadAuth());
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const signedIn = authIsAuthenticated(auth);

  function handleSignOut() {
    clearAuth();
    clearSession();
    setAuth({ accessToken: null, user: null });
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4"
      >
        <Link
          href="/"
          className="group flex items-baseline gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
        >
          <span className="font-display text-2xl leading-none text-ink">
            Shop
            <span className="italic text-clay">Sense</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${
                  active
                    ? "bg-ink text-paper"
                    : "text-ink-2 hover:bg-paper-2 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {signedIn ? (
            <>
              <Link
                href="/dashboard"
                className="hidden h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:inline-flex"
              >
                Workspace
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="hidden h-11 items-center rounded-full border border-rule-strong px-4 text-sm font-medium text-ink transition hover:bg-paper-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay sm:inline-flex"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="hidden h-11 items-center rounded-full px-4 text-sm font-medium text-ink-2 transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay sm:inline-flex"
              >
                Sign in
              </Link>
              <Link
                href="/auth/signup"
                className="hidden h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:inline-flex"
              >
                Start free
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rule-strong text-ink transition hover:bg-paper-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay md:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-rule bg-paper px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`flex h-12 items-center rounded-xl px-4 text-sm transition ${
                    pathname === link.href
                      ? "bg-ink text-paper"
                      : "text-ink-2 hover:bg-paper-2"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 space-y-2 border-t border-rule pt-3">
              {signedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="flex h-12 items-center justify-center rounded-xl bg-ink px-4 text-sm font-semibold text-paper"
                  >
                    Workspace
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex h-12 w-full items-center rounded-xl px-4 text-sm text-ink-2 transition hover:bg-paper-2"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/signup"
                    className="flex h-12 items-center justify-center rounded-xl bg-ink px-4 text-sm font-semibold text-paper"
                  >
                    Start free
                  </Link>
                  <Link
                    href="/auth/login"
                    className="flex h-12 items-center justify-center rounded-xl border border-rule-strong px-4 text-sm font-medium text-ink"
                  >
                    Sign in
                  </Link>
                </>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
