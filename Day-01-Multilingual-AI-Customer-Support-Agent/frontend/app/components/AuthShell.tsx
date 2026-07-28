import Link from "next/link";
import { AlertIcon, CheckIcon } from "./icons";

const PROOF = [
  "Ships with multilingual replies out of the box",
  "Reads the screenshots your customers send",
  "Guardrailed to commerce — it stays on topic",
];

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden overflow-hidden border-r border-rule bg-paper-2 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="grid-lines pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="halo pointer-events-none absolute -left-20 top-1/3 h-[24rem] w-[24rem]"
          aria-hidden="true"
        />

        <Link
          href="/"
          className="relative w-fit rounded font-display text-2xl leading-none text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-4 focus-visible:ring-offset-paper-2"
        >
          Shop<span className="italic text-clay">Sense</span>
        </Link>

        <div className="relative">
          <p className="eyebrow">AI shopping assistant</p>
          <p className="mt-5 max-w-md font-display text-4xl leading-[1.1] text-ink">
            Launch a storefront assistant that actually{" "}
            <span className="italic text-clay">closes the sale</span>.
          </p>
          <ul className="mt-8 space-y-3">
            {PROOF.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-ink-2"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pine-tint text-pine">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative font-mono text-xs text-ink-3">
          Open source · Day 1 of the 30-Day AI Suite Challenge
        </p>
      </aside>

      <div className="flex flex-col items-center justify-center px-6 py-14 sm:px-10">
        <main className="w-full max-w-md">
          <Link
            href="/"
            className="mb-9 inline-block rounded font-display text-2xl leading-none text-ink lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
          >
            Shop<span className="italic text-clay">Sense</span>
          </Link>

          <h1 className="font-display text-4xl leading-tight text-ink">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-2">{subtitle}</p>
          {children}
          {footer}
        </main>
      </div>
    </div>
  );
}

export function Field({
  id,
  label,
  type,
  value,
  onChange,
  autoComplete,
  hint,
  minLength,
  error,
  trailing,
}: {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  hint?: string;
  minLength?: number;
  error?: string;
  trailing?: React.ReactNode;
}) {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`h-12 w-full rounded-xl border bg-paper px-4 text-sm text-ink outline-none transition placeholder:text-ink-3 focus:bg-card focus:ring-2 focus:ring-clay/20 ${
            trailing ? "pr-24" : ""
          } ${error ? "border-clay" : "border-rule-strong focus:border-clay"}`}
        />
        {trailing}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-3">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-xs text-clay"
        >
          <AlertIcon className="mt-px h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-xl bg-clay-tint px-4 py-3 text-sm text-clay"
    >
      <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
      {message}
    </p>
  );
}

export function SubmitButton({
  isLoading,
  idleLabel,
  loadingLabel,
}: {
  isLoading: boolean;
  idleLabel: string;
  loadingLabel: string;
}) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isLoading && <span className="spinner" aria-hidden="true" />}
      {isLoading ? loadingLabel : idleLabel}
    </button>
  );
}
