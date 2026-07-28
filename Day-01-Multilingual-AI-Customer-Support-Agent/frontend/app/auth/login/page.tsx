"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login, saveAuth } from "../../lib/auth";
import { consumeReturnTo } from "../../lib/returnTo";
import {
  AuthShell,
  Field,
  FormError,
  SubmitButton,
} from "../../components/AuthShell";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      saveAuth(await login(email, password));
      router.replace(consumeReturnTo("/dashboard"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
      setIsLoading(false);
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to open your assistant workspace, prompt library and embed settings."
      footer={
        <p className="mt-8 border-t border-rule pt-6 text-sm text-ink-2">
          New here?{" "}
          <Link
            href="/auth/signup"
            className="rounded font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            Create a free account
          </Link>
        </p>
      }
    >
      <form className="mt-9 space-y-5" onSubmit={handleSubmit} noValidate>
        <Field
          id="email"
          label="Work email"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />
        <Field
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute right-2 top-1/2 flex h-9 -translate-y-1/2 items-center rounded-lg px-3 text-xs font-semibold text-ink-3 transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
        />

        <div className="flex justify-end">
          <Link
            href="/auth/password-reset"
            className="rounded text-sm text-ink-2 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            Forgot your password?
          </Link>
        </div>

        {error && <FormError message={error} />}

        <SubmitButton
          isLoading={isLoading}
          idleLabel="Sign in"
          loadingLabel="Signing in…"
        />
      </form>
    </AuthShell>
  );
}
