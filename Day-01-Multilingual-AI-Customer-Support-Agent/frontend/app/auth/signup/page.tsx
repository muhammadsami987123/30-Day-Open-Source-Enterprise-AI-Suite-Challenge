"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signup, saveAuth } from "../../lib/auth";
import { consumeReturnTo } from "../../lib/returnTo";
import {
  AuthShell,
  Field,
  FormError,
  SubmitButton,
} from "../../components/AuthShell";

const STRENGTH_LABELS = ["Too short", "Weak", "Fair", "Strong"] as const;

function scorePassword(password: string): number {
  if (password.length < 8) return 0;
  let score = 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password) || /[^\w\s]/.test(password)) score += 1;
  return Math.min(score, 3);
}

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const score = scorePassword(password);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldError(null);

    if (password.length < 8) {
      setFieldError("Use at least 8 characters.");
      return;
    }

    setIsLoading(true);
    try {
      saveAuth(await signup(name, email, password));
      router.replace(consumeReturnTo("/dashboard"));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create your account."
      );
      setIsLoading(false);
    }
  }

  return (
    <AuthShell
      title="Start building"
      subtitle="Create a free account to design your shopping assistant, save prompts and grab an embed snippet."
      footer={
        <p className="mt-8 border-t border-rule pt-6 text-sm text-ink-2">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="rounded font-semibold text-clay transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form className="mt-9 space-y-5" onSubmit={handleSubmit} noValidate>
        <Field
          id="name"
          label="Full name"
          type="text"
          value={name}
          onChange={setName}
          autoComplete="name"
        />
        <Field
          id="email"
          label="Work email"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <div>
          <Field
            id="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(value) => {
              setPassword(value);
              if (fieldError) setFieldError(null);
            }}
            autoComplete="new-password"
            minLength={8}
            error={fieldError ?? undefined}
            hint="At least 8 characters. Mix cases and add a number for a stronger password."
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

          {password.length > 0 && (
            <div className="mt-3 flex items-center gap-3">
              <div className="flex flex-1 gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((index) => (
                  <span
                    key={index}
                    className={`h-1 flex-1 rounded-full transition ${
                      index < score ? "bg-pine" : "bg-paper-3"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-ink-3">
                {STRENGTH_LABELS[score]}
              </span>
            </div>
          )}
        </div>

        {error && <FormError message={error} />}

        <SubmitButton
          isLoading={isLoading}
          idleLabel="Create free account"
          loadingLabel="Creating account…"
        />

        <p className="text-xs leading-relaxed text-ink-3">
          By creating an account you agree to our{" "}
          <Link
            href="/terms"
            className="rounded text-ink underline decoration-clay decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            terms of service
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy"
            className="rounded text-ink underline decoration-clay decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            privacy policy
          </Link>
          .
        </p>
      </form>
    </AuthShell>
  );
}
