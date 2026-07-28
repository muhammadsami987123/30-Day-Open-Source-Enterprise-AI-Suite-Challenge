"use client";

import { useState } from "react";
import Link from "next/link";
import { confirmPasswordReset, requestPasswordReset } from "../../lib/auth";
import {
  AuthShell,
  Field,
  FormError,
  SubmitButton,
} from "../../components/AuthShell";

type Mode = "request" | "confirm";

export default function PasswordResetPage() {
  const [mode, setMode] = useState<Mode>("request");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setMessage(null);
  }

  async function handleRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setIsLoading(true);

    try {
      const result = await requestPasswordReset(email);
      setMessage(result.message);
      if (result.debug_token) {
        // Dev convenience: no mail server is configured in this demo.
        setToken(result.debug_token);
        setMode("confirm");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not request password reset."
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleConfirm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await confirmPasswordReset(token, newPassword);
      setMessage(result.message);
      setNewPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reset password.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthShell
      title={mode === "request" ? "Reset your password" : "Choose a new password"}
      subtitle={
        mode === "request"
          ? "Enter the email on your account and we'll generate a single-use reset token."
          : "Paste the token you received, then pick a new password."
      }
      footer={
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-sm">
          <button
            type="button"
            onClick={() => switchMode(mode === "request" ? "confirm" : "request")}
            className="rounded text-ink-2 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            {mode === "request" ? "I already have a token" : "Request a new token"}
          </button>
          <Link
            href="/auth/login"
            className="rounded font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            Back to sign in
          </Link>
        </div>
      }
    >
      {message && (
        <p
          role="status"
          className="mt-7 rounded-xl bg-pine-tint px-4 py-3 text-sm text-pine"
        >
          {message}
        </p>
      )}

      {mode === "request" ? (
        <form className="mt-6 space-y-5" onSubmit={handleRequest} noValidate>
          <Field
            id="reset-email"
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            autoComplete="email"
          />
          {error && <FormError message={error} />}
          <SubmitButton
            isLoading={isLoading}
            idleLabel="Send reset token"
            loadingLabel="Sending reset token…"
          />
        </form>
      ) : (
        <form className="mt-6 space-y-5" onSubmit={handleConfirm} noValidate>
          <Field
            id="reset-token"
            label="Reset token"
            type="text"
            value={token}
            onChange={setToken}
            autoComplete="one-time-code"
          />
          <Field
            id="new-password"
            label="New password"
            type="password"
            value={newPassword}
            onChange={setNewPassword}
            autoComplete="new-password"
            minLength={8}
            hint="At least 8 characters."
          />
          {error && <FormError message={error} />}
          <SubmitButton
            isLoading={isLoading}
            idleLabel="Reset password"
            loadingLabel="Resetting password…"
          />
        </form>
      )}
    </AuthShell>
  );
}
