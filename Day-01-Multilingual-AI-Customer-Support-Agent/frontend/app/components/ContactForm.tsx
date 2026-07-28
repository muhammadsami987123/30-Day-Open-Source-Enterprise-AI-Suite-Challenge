"use client";

import { useState } from "react";
import { AlertIcon, CheckIcon, SendIcon } from "./icons";

const CONTACT_EMAIL = "m.samiwaseem1234@gmail.com";

const TOPICS = [
  "Product question",
  "Bug report",
  "Freelance / collaboration",
  "Something else",
];

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "Please tell us your name.";
    if (!email.trim()) {
      next.email = "We need an email address to reply to.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "That doesn't look like a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please add a little more detail (at least 10 characters).";
    }
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    // No mail service is wired up yet, so hand the composed message to the
    // user's own mail client rather than pretending it was delivered.
    const subject = `[${topic}] from ${name.trim()}`;
    const body = `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-rule bg-card p-9 text-center"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pine-tint text-pine">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h2 className="mt-5 font-display text-3xl text-ink">
          Your mail client is open
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-2">
          We drafted the message for you — press send there and it lands in the
          inbox. If nothing opened, email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded text-ink underline decoration-clay decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          directly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-7 inline-flex h-11 items-center rounded-xl border border-rule-strong px-5 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-rule bg-card p-7 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="contact-name"
          label="Your name"
          error={errors.name}
          required
        >
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass(Boolean(errors.name))}
          />
        </FormField>

        <FormField
          id="contact-email"
          label="Email"
          error={errors.email}
          required
        >
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClass(Boolean(errors.email))}
          />
        </FormField>
      </div>

      <div className="mt-5">
        <FormField id="contact-topic" label="Topic">
          <select
            id="contact-topic"
            name="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className={`${inputClass(false)} cursor-pointer`}
          >
            {TOPICS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="mt-5">
        <FormField
          id="contact-message"
          label="Message"
          hint="What are you trying to do, and what happened instead?"
          error={errors.message}
          required
        >
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : "contact-message-hint"
            }
            className={`${inputClass(Boolean(errors.message))} h-auto resize-y py-3 leading-relaxed`}
          />
        </FormField>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 sm:w-auto"
      >
        <SendIcon className="h-4 w-4" />
        Send message
      </button>

      <p className="mt-3.5 font-mono text-xs text-ink-3">
        Opens your mail client with the message drafted.
      </p>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return `h-12 w-full rounded-xl border bg-paper px-4 text-sm text-ink outline-none transition placeholder:text-ink-3 focus:bg-card focus:ring-2 focus:ring-clay/20 ${
    hasError ? "border-clay" : "border-rule-strong focus:border-clay"
  }`;
}

function FormField({
  id,
  label,
  hint,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-ink"
      >
        {label}
        {required && (
          <span className="text-clay" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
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
