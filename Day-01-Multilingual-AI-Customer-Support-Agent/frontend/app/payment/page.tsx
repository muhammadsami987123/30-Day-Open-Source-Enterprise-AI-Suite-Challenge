"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { findPlan } from "../lib/plans";
import {
  AlertIcon,
  CheckIcon,
  LockIcon,
  ShieldIcon,
} from "../components/icons";

export default function PaymentPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<CheckoutFallback />}>
          <Checkout />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

function CheckoutFallback() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-3">
        Loading your order…
      </p>
    </div>
  );
}

interface Errors {
  name?: string;
  card?: string;
  expiry?: string;
  cvc?: string;
}

function Checkout() {
  const params = useSearchParams();
  const plan = findPlan(params.get("plan"));
  const yearly = params.get("period") === "yearly";
  const price = yearly ? plan.yearly : plan.monthly;
  const tax = Math.round(price * 0.05 * 100) / 100;
  const total = Math.round((price + tax) * 100) / 100;

  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const digits = card.replace(/\D/g, "");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Errors = {};
    if (!name.trim()) found.name = "Enter the name printed on the card.";
    if (digits.length < 13 || digits.length > 19) {
      found.card = "Enter a card number between 13 and 19 digits.";
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      found.expiry = "Use MM/YY.";
    }
    if (!/^\d{3,4}$/.test(cvc)) found.cvc = "3 or 4 digits.";

    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pine-tint text-pine">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h1 className="mt-7 font-display text-4xl leading-tight text-ink">
          Nothing was charged
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-2">
          This is an open-source demo with no payment processor connected, so the
          form validated your details and stopped there. Your{" "}
          <strong className="font-semibold text-ink">{plan.name}</strong>{" "}
          selection was not billed.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex h-12 items-center rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
          >
            Go to the workspace
          </Link>
          <Link
            href="/pricing"
            className="inline-flex h-12 items-center rounded-xl border border-rule-strong px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            Back to pricing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="border-b border-rule bg-paper-2">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <p className="eyebrow">Checkout</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            Confirm your plan
          </h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[1.15fr_0.85fr]">
        <form onSubmit={handleSubmit} noValidate>
          <p className="flex items-start gap-2.5 rounded-xl border border-rule bg-clay-tint px-4 py-3 text-sm leading-relaxed text-clay">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            Demo checkout — no processor is connected. Do not enter a real card
            number.
          </p>

          <fieldset className="mt-8">
            <legend className="eyebrow">Card details</legend>

            <div className="mt-6 space-y-5">
              <PaymentField
                id="card-name"
                label="Name on card"
                value={name}
                onChange={setName}
                autoComplete="cc-name"
                error={errors.name}
                placeholder="As printed on the card"
              />

              <PaymentField
                id="card-number"
                label="Card number"
                value={card}
                onChange={(value) =>
                  setCard(
                    value
                      .replace(/\D/g, "")
                      .slice(0, 19)
                      .replace(/(.{4})/g, "$1 ")
                      .trim()
                  )
                }
                autoComplete="cc-number"
                inputMode="numeric"
                error={errors.card}
                placeholder="4242 4242 4242 4242"
                mono
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <PaymentField
                  id="card-expiry"
                  label="Expiry"
                  value={expiry}
                  onChange={(value) => {
                    const clean = value.replace(/\D/g, "").slice(0, 4);
                    setExpiry(
                      clean.length > 2
                        ? `${clean.slice(0, 2)}/${clean.slice(2)}`
                        : clean
                    );
                  }}
                  autoComplete="cc-exp"
                  inputMode="numeric"
                  error={errors.expiry}
                  placeholder="MM/YY"
                  mono
                />
                <PaymentField
                  id="card-cvc"
                  label="CVC"
                  value={cvc}
                  onChange={(value) => setCvc(value.replace(/\D/g, "").slice(0, 4))}
                  autoComplete="cc-csc"
                  inputMode="numeric"
                  error={errors.cvc}
                  placeholder="123"
                  mono
                />
              </div>
            </div>
          </fieldset>

          <button
            type="submit"
            className="mt-9 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 sm:w-auto"
          >
            <LockIcon className="h-4 w-4" />
            Pay ${total.toFixed(2)}
          </button>

          <p className="mt-4 flex items-center gap-2 font-mono text-xs text-ink-3">
            <ShieldIcon className="h-3.5 w-3.5 text-pine" />
            Card details are never sent anywhere in this demo.
          </p>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-rule bg-card p-7">
            <h2 className="eyebrow">Order summary</h2>

            <div className="mt-6 flex items-baseline justify-between border-b border-rule pb-5">
              <div>
                <p className="font-display text-2xl text-ink">{plan.name}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-ink-3">
                  Billed {yearly ? "yearly" : "monthly"}
                </p>
              </div>
              <p className="font-display text-2xl tabular-nums text-ink">
                ${price}
              </p>
            </div>

            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between text-ink-2">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">${price.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-ink-2">
                <dt>Estimated tax</dt>
                <dd className="tabular-nums">${tax.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between border-t border-rule pt-3 text-base font-semibold text-ink">
                <dt>Total due today</dt>
                <dd className="tabular-nums">${total.toFixed(2)}</dd>
              </div>
            </dl>

            <ul className="mt-7 space-y-2.5 border-t border-rule pt-6">
              {plan.features.slice(0, 5).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-2"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-pine-tint text-pine">
                    <CheckIcon className="h-2.5 w-2.5" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-rule pt-5 text-xs leading-relaxed text-ink-3">
              Cancel any time. Refunds are pro rata — see the{" "}
              <Link
                href="/refunds"
                className="rounded text-ink underline decoration-clay decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                refund policy
              </Link>
              .
            </p>
          </div>

          <Link
            href="/pricing"
            className="mt-4 inline-block rounded text-sm text-ink-2 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            ← Change plan
          </Link>
        </aside>
      </div>
    </>
  );
}

function PaymentField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  inputMode,
  error,
  placeholder,
  mono,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  inputMode?: "numeric";
  error?: string;
  placeholder?: string;
  mono?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 h-12 w-full rounded-xl border bg-paper px-4 text-sm text-ink outline-none transition placeholder:text-ink-3 focus:bg-card focus:ring-2 focus:ring-clay/20 ${
          mono ? "font-mono tabular-nums" : ""
        } ${error ? "border-clay" : "border-rule-strong focus:border-clay"}`}
      />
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
