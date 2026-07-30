"use client";

import { useState } from "react";
import { CheckIcon, SaveIcon } from "./icons";

export interface CodeSample {
  id: string;
  label: string;
  language: string;
  code: string;
}

export default function CodeTabs({
  samples,
  label,
}: {
  samples: CodeSample[];
  label: string;
}) {
  const [activeId, setActiveId] = useState(samples[0].id);
  const [copied, setCopied] = useState(false);

  const active = samples.find((sample) => sample.id === activeId) ?? samples[0];

  async function copy() {
    try {
      await navigator.clipboard.writeText(active.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-rule bg-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-rule bg-paper-2 px-4 py-3">
        <div className="flex flex-wrap gap-1" role="tablist" aria-label={label}>
          {samples.map((sample) => {
            const selected = sample.id === active.id;
            return (
              <button
                key={sample.id}
                type="button"
                role="tab"
                id={`tab-${sample.id}`}
                aria-selected={selected}
                aria-controls={`panel-${sample.id}`}
                onClick={() => setActiveId(sample.id)}
                className={`min-h-11 rounded-lg px-3.5 font-mono text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${
                  selected
                    ? "bg-ink text-paper"
                    : "text-ink-2 hover:bg-paper-3 hover:text-ink"
                }`}
              >
                {sample.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={copy}
          className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 font-mono text-xs text-ink-2 transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
        >
          {copied ? (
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
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        tabIndex={0}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-clay"
      >
        <pre className="overflow-x-auto bg-paper px-5 py-5 font-mono text-xs leading-relaxed text-ink-2">
          <code>{active.code}</code>
        </pre>
      </div>
    </div>
  );
}
