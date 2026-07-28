"use client";

import { useState } from "react";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

// Demo login gate. In production, wire the submit handler to Better Auth.
// Here it simply marks the local session as authenticated to lift the query cap.
export default function LoginModal({
  open,
  onClose,
  onAuthenticated,
}: LoginModalProps) {
  const [email, setEmail] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="animate-rise relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <h2 className="text-xl font-semibold text-slate-900">
          You&apos;ve used your free questions
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Sign in to continue chatting with the support agent.
        </p>

        <form
          className="mt-5 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) onAuthenticated();
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-[color:var(--ring)]"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Continue
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-400">
          Demo gate — replace with Better Auth in production.
        </p>
      </div>
    </div>
  );
}
