"use client";

import { useEffect, useRef, useState } from "react";
import {
  type ChatMessage,
  type SessionState,
  FREE_QUERY_LIMIT,
  isGated,
} from "../lib/session";
import { streamChat, uploadImage, validateImage } from "../lib/api";

interface ChatDemoProps {
  session: SessionState;
  onSessionChange: (next: SessionState) => void;
  onGated: () => void;
}

export default function ChatDemo({
  session,
  onSessionChange,
  onGated,
}: ChatDemoProps) {
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attachment, setAttachment] = useState<File | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [session.messages, isStreaming]);

  const remaining = Math.max(0, FREE_QUERY_LIMIT - session.guestQueryCount);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateImage(file);
    if (err) {
      setError(err);
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    setAttachment(file);
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || isStreaming) return;

    if (isGated(session)) {
      onGated();
      return;
    }

    setError(null);

    // Validate + upload attachment first (backend enforces the same rules).
    if (attachment) {
      try {
        await uploadImage(attachment);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed.");
        return;
      }
    }

    const userMsg: ChatMessage = {
      role: "user",
      content: attachment ? `${text}\n[attached image: ${attachment.name}]` : text,
    };
    const history = [...session.messages, userMsg];

    // Optimistically add the user message + an empty assistant slot.
    let working: SessionState = {
      ...session,
      messages: [...history, { role: "assistant", content: "" }],
      guestQueryCount: session.isAuthenticated
        ? session.guestQueryCount
        : session.guestQueryCount + 1,
    };
    onSessionChange(working);
    setInput("");
    setAttachment(null);
    if (fileRef.current) fileRef.current.value = "";
    setIsStreaming(true);

    try {
      await streamChat(history, (chunk) => {
        working = {
          ...working,
          messages: working.messages.map((m, i) =>
            i === working.messages.length - 1
              ? { ...m, content: m.content + chunk }
              : m
          ),
        };
        onSessionChange(working);
      });
    } catch {
      setError("Could not reach the support agent. Is the backend running?");
      working = {
        ...working,
        messages: working.messages.slice(0, -1),
      };
      onSessionChange(working);
    } finally {
      setIsStreaming(false);
      // If the guest just hit the limit, surface the gate for next time.
      if (!working.isAuthenticated && working.guestQueryCount >= FREE_QUERY_LIMIT) {
        onGated();
      }
    }
  }

  return (
    <section id="demo" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Live Demo Chatbot
          </h2>
          <p className="mt-2 text-slate-600">
            Ask about orders, shipping, returns or products — in any language.
          </p>
          {!session.isAuthenticated && (
            <p className="mt-2 text-sm font-medium text-brand-600">
              {remaining} free question{remaining === 1 ? "" : "s"} remaining
            </p>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
          {/* messages */}
          <div
            ref={scrollRef}
            className="chat-scroll h-96 space-y-4 overflow-y-auto bg-slate-50 p-5"
          >
            {session.messages.length === 0 && (
              <div className="flex h-full items-center justify-center text-center text-sm text-slate-400">
                <p>
                  👋 Try: &quot;Where is my order #12345?&quot; or
                  &quot;Mera order kab aayega?&quot;
                </p>
              </div>
            )}

            {session.messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-brand text-white"
                      : "border border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  {m.content || (
                    <span className="inline-flex gap-1">
                      <span className="animate-bounce">·</span>
                      <span className="animate-bounce [animation-delay:0.15s]">·</span>
                      <span className="animate-bounce [animation-delay:0.3s]">·</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* composer */}
          <div className="border-t border-slate-200 bg-white p-4">
            {error && (
              <p className="mb-2 text-sm text-red-600">{error}</p>
            )}
            {attachment && (
              <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
                <span>🖼️ {attachment.name}</span>
                <button
                  onClick={() => {
                    setAttachment(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="text-red-500 hover:underline"
                >
                  remove
                </button>
              </div>
            )}
            <div className="flex items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                onChange={handleFile}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-slate-500 transition hover:bg-slate-100"
                title="Attach a PNG/JPG image (max 2 MB)"
              >
                📎
              </label>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your question…"
                disabled={isStreaming}
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-[color:var(--ring)] disabled:opacity-60"
              />
              <button
                onClick={handleSend}
                disabled={isStreaming || !input.trim()}
                className="rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-50"
              >
                {isStreaming ? "…" : "Send"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
