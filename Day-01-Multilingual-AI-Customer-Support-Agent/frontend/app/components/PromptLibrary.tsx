"use client";

import { useState } from "react";
import {
  PROMPT_CATEGORIES,
  PROMPT_LIBRARY,
  type PromptTemplate,
} from "../lib/prompts";
import { ArrowRightIcon, CheckIcon, CloseIcon, SaveIcon } from "./icons";

type Filter = "All" | (typeof PROMPT_CATEGORIES)[number];

const FILTERS: Filter[] = ["All", ...PROMPT_CATEGORIES];

export default function PromptLibrary({
  onReuse,
}: {
  onReuse: (prompt: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<PromptTemplate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible =
    filter === "All"
      ? PROMPT_LIBRARY
      : PROMPT_LIBRARY.filter((item) => item.category === filter);

  async function copy(text: string, id: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <section
      aria-labelledby="prompt-library-heading"
      className="rounded-2xl border border-rule bg-card"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule px-6 py-5">
        <div>
          <h2 id="prompt-library-heading" className="eyebrow">
            Prompt library
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            Tested prompts for shopping assistants. Reuse one here, or copy the
            portable version into any other AI tool.
          </p>
        </div>
        <p className="font-mono text-xs text-ink-3">
          {visible.length} of {PROMPT_LIBRARY.length}
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2 border-b border-rule px-6 py-4"
        role="group"
        aria-label="Filter prompts by category"
      >
        {FILTERS.map((option) => {
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={active}
              className={`min-h-11 rounded-full border px-4 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-rule text-ink-2 hover:border-rule-strong hover:text-ink"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <ul className="grid gap-px bg-rule sm:grid-cols-2">
        {visible.map((template) => (
          <li key={template.id} className="flex flex-col bg-card p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-clay">
              {template.category}
            </p>
            <h3 className="mt-2.5 text-base font-semibold text-ink">
              {template.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
              {template.summary}
            </p>

            <p className="mt-4 rounded-xl border border-rule bg-paper px-4 py-3 font-mono text-xs leading-relaxed text-ink-2">
              {template.prompt}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onReuse(template.prompt)}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-ink px-4 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
              >
                Use it
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => copy(template.prompt, template.id)}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-rule-strong px-4 text-sm font-medium text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                {copiedId === template.id ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-pine" />
                    Copied
                  </>
                ) : (
                  <>
                    <SaveIcon className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(template)}
                className="ml-auto rounded px-1 text-sm text-ink-2 underline decoration-rule-strong decoration-1 underline-offset-4 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                View template
              </button>
            </div>
          </li>
        ))}
      </ul>

      {open && (
        <PromptDialog
          template={open}
          onClose={() => setOpen(null)}
          onReuse={(prompt) => {
            onReuse(prompt);
            setOpen(null);
          }}
          onCopy={copy}
          copiedId={copiedId}
        />
      )}
    </section>
  );
}

function PromptDialog({
  template,
  onClose,
  onReuse,
  onCopy,
  copiedId,
}: {
  template: PromptTemplate;
  onClose: () => void;
  onReuse: (prompt: string) => void;
  onCopy: (text: string, id: string) => void;
  copiedId: string | null;
}) {
  const portableId = `${template.id}-portable`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div className="max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-rule bg-card p-7 shadow-[0_30px_80px_rgb(23_21_15/0.25)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-clay">
              {template.category}
            </p>
            <h3
              id="prompt-dialog-title"
              className="mt-2 font-display text-3xl text-ink"
            >
              {template.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            autoFocus
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rule text-ink-2 transition hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-2">
          {template.summary}
        </p>

        <h4 className="eyebrow mt-8">Try it here</h4>
        <p className="mt-3 rounded-xl border border-rule bg-paper px-4 py-3 font-mono text-xs leading-relaxed text-ink-2">
          {template.prompt}
        </p>

        <h4 className="eyebrow mt-7">
          Portable version — for any AI tool
        </h4>
        <p className="mt-2 text-xs leading-relaxed text-ink-3">
          Replace the <code className="text-clay">{"{PLACEHOLDERS}"}</code> and
          paste into ChatGPT, Claude, Gemini, or your own system prompt.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-xl border border-rule bg-paper px-4 py-3 font-mono text-xs leading-relaxed text-ink-2">
          <code>{template.portable}</code>
        </pre>

        <div className="mt-7 flex flex-wrap gap-2 border-t border-rule pt-6">
          <button
            type="button"
            onClick={() => onReuse(template.prompt)}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-ink px-5 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
          >
            Use in chat
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onCopy(template.portable, portableId)}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-rule-strong px-5 text-sm font-medium text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            {copiedId === portableId ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-pine" />
                Copied
              </>
            ) : (
              <>
                <SaveIcon className="h-3.5 w-3.5" />
                Copy portable prompt
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
