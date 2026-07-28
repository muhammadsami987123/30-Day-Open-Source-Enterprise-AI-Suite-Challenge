"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  type AuthState,
  isAuthenticated as authIsAuthenticated,
  loadAuth,
} from "../lib/auth";
import { rememberReturnTo } from "../lib/returnTo";

type Status = "checking" | "allowed";

/**
 * Client-side gate for the signed-in workspace. The session token lives in
 * localStorage, so the check can only run after mount — render a placeholder
 * until then rather than flashing protected content.
 */
export default function AuthGuard({
  children,
}: {
  children: (auth: AuthState) => React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("checking");
  const [auth, setAuth] = useState<AuthState>({
    accessToken: null,
    user: null,
  });

  useEffect(() => {
    const stored = loadAuth();
    if (!authIsAuthenticated(stored)) {
      rememberReturnTo(pathname);
      router.replace("/auth/login");
      return;
    }
    setAuth(stored);
    setStatus("allowed");
  }, [pathname, router]);

  if (status === "checking") {
    return (
      <div
        className="flex min-h-dvh items-center justify-center bg-paper"
        role="status"
        aria-live="polite"
      >
        <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-3">
          <span className="spinner" aria-hidden="true" />
          Checking your session
        </span>
      </div>
    );
  }

  return <>{children(auth)}</>;
}
