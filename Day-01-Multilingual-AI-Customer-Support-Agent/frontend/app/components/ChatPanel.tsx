"use client";

import { useEffect, useRef, useState } from "react";
import {
  type ChatMessage,
  type SessionState,
  FREE_QUERY_LIMIT,
  isGated,
} from "../lib/session";
import { streamChat, uploadImage, validateImage } from "../lib/api";
import {
  AlertIcon,
  CloseIcon,
  PaperclipIcon,
  SendIcon,
  SparkIcon,
} from "./icons";

interface ChatPanelProps {
  session: SessionState;
  onSessionChange: (next: SessionState) => void;
  onGated: () => void;
  /** Tailwind height for the transcript area. */
  heightClass?: string;
  /** Controlled draft text. Omit to let the panel own its input state. */
  value?: string;
  onValueChange?: (next: string) => void;
}

const SUGGESTIONS = [
  "Where is my order #12345?",
  "Mera order kab aayega?",
  "¿Cómo devuelvo un artículo?",
  "Is this in stock in size M?",
];

export default function ChatPanel({
  session,
  onSessionChange,
  onGated,
  heightClass = "h-[26rem]",
  value,
  onValueChange,
}: ChatPanelProps) {
  const [ownInput, setOwnInput] = useState("");
  const input = value ?? ownInput;
  const setInput = onValueChange ?? setOwnInput;
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attachment, setAttachment] = useState<File | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [session.messages, isStreaming]);

  const remaining = Math.max(0, FREE_QUERY_LIMIT - session.guestQueryCount);
  const gated = isGated(session);

  function clearAttachment() {
    setAttachment(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = event.target.files?.[0];
    if (!file) return;
    const validationError = validateImage(file);
    if (validationError) {
      setError(validationError);
      clearAttachment();
      return;
    }
    setAttachment(file);
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || isStreaming) return;

    // Check the gate before counting, so the last free question still runs.
    if (gated) {
      onGated();
      return;
    }

    setError(null);
    setIsStreaming(true);

    let images: string[] = [];
    if (attachment) {
      try {
        images = [await uploadImage(attachment)];
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed.");
        setIsStreaming(false);
        return;
      }
    }

    const userMsg: ChatMessage = { role: "user", content: text, images };
    const history = [...session.messages, userMsg];

    let working: SessionState = {
      ...session,
      messages: [...history, { role: "assistant", content: "" }],
      guestQueryCount: session.isAuthenticated
        ? session.guestQueryCount
        : session.guestQueryCount + 1,
    };
    onSessionChange(working);
    setInput("");
    clearAttachment();

    try {
      await streamChat(history, (chunk) => {
        working = {
          ...working,
          messages: working.messages.map((message, index) =>
            index === working.messages.length - 1
              ? { ...message, content: message.content + chunk }
              : message
          ),
        };
        onSessionChange(working);
      });

      const last = working.messages[working.messages.length - 1];
      if (!last.content.trim()) {
        working = { ...working, messages: working.messages.slice(0, -1) };
        onSessionChange(working);
        setError("The agent returned an empty reply. Please try again.");
      }
    } catch {
      setError("Could not reach the support agent. Is the backend running?");
      working = { ...working, messages: working.messages.slice(0, -1) };
      onSessionChange(working);
    } finally {
      setIsStreaming(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-rule bg-card shadow-[0_20px_60px_rgb(23_21_15/0.07)]">
      <div className="flex items-center justify-between border-b border-rule bg-paper-2 px-5 py-3">
        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-3">
          <span className="h-2 w-2 rounded-full bg-pine" aria-hidden="true" />
          Agent online
        </span>
        {!session.isAuthenticated && (
          <span className="font-mono text-xs text-ink-3">
            {remaining}/{FREE_QUERY_LIMIT} free left
          </span>
        )}
      </div>

      <div
        ref={scrollRef}
        className={`chat-scroll ${heightClass} space-y-4 overflow-y-auto bg-paper px-5 py-5`}
        role="log"
        aria-live="polite"
        aria-label="Conversation with the support agent"
      >
        {session.messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rule bg-card text-clay">
              <SparkIcon className="h-7 w-7" />
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-ink-3">
              Ask about orders, shipping, returns or products — in any language.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setInput(suggestion);
                    inputRef.current?.focus();
                  }}
                  className="rounded-full border border-rule bg-card px-3.5 py-2 text-sm text-ink-2 transition hover:border-clay hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          session.messages.map((message, index) => {
            const isUser = message.role === "user";
            const isPending =
              !isUser &&
              !message.content &&
              index === session.messages.length - 1;
            return (
              <div
                key={index}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? "bg-ink text-paper"
                      : "border border-rule bg-card text-ink"
                  }`}
                >
                  {message.images && message.images.length > 0 && (
                    <span className="mb-2 flex flex-wrap gap-2">
                      {message.images.map((src, imageIndex) => (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          key={imageIndex}
                          src={src}
                          alt="Attached screenshot"
                          className="h-20 w-20 rounded-lg object-cover ring-1 ring-black/10"
                        />
                      ))}
                    </span>
                  )}
                  {isPending ? (
                    <span className="flex items-center gap-1.5 py-0.5 text-ink-3">
                      <span className="sr-only">
                        The agent is typing a reply
                      </span>
                      <span className="typing-dot" />
                      <span className="typing-dot [animation-delay:0.15s]" />
                      <span className="typing-dot [animation-delay:0.3s]" />
                    </span>
                  ) : (
                    <span className="whitespace-pre-wrap">
                      {message.content}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="border-t border-rule bg-card p-4">
        {error && (
          <p
            role="alert"
            className="mb-3 flex items-start gap-2 rounded-xl bg-clay-tint px-3 py-2 text-sm text-clay"
          >
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </p>
        )}

        {gated && (
          <p className="mb-3 rounded-xl border border-rule bg-paper-2 px-3 py-2 text-sm text-ink-2">
            You&apos;ve used all {FREE_QUERY_LIMIT} free questions. Sign in to
            keep chatting.
          </p>
        )}

        {attachment && (
          <div className="mb-3 flex items-center gap-2 rounded-xl bg-paper-2 px-3 py-2 text-sm text-ink-2">
            <span className="truncate">{attachment.name}</span>
            <button
              type="button"
              onClick={clearAttachment}
              aria-label={`Remove attachment ${attachment.name}`}
              className="ml-auto flex h-7 w-7 items-center justify-center rounded-full text-ink-3 transition hover:bg-paper-3 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="flex items-end gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".png,.jpg,.jpeg,image/png,image/jpeg"
            onChange={handleFile}
            className="sr-only"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            title="Attach a PNG or JPG image (max 2 MB)"
            className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-rule-strong text-ink-3 transition hover:border-ink hover:text-ink focus-within:ring-2 focus-within:ring-clay"
          >
            <PaperclipIcon className="h-5 w-5" />
            <span className="sr-only">Attach an image</span>
          </label>

          <label htmlFor="chat-input" className="sr-only">
            Your question
          </label>
          <input
            id="chat-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type your question…"
            disabled={isStreaming}
            autoComplete="off"
            className="h-12 min-w-0 flex-1 rounded-xl border border-rule-strong bg-paper px-4 text-sm text-ink outline-none transition placeholder:text-ink-3 focus:border-clay focus:bg-card focus:ring-2 focus:ring-clay/20 disabled:opacity-60"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isStreaming}
            className="flex h-12 items-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isStreaming ? (
              <span className="spinner" aria-hidden="true" />
            ) : (
              <SendIcon className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">
              {isStreaming ? "Sending" : "Send"}
            </span>
          </button>
        </div>

        <p className="mt-2.5 font-mono text-xs text-ink-3">
          PNG or JPG · max 2 MB · Enter to send
        </p>
      </div>
    </div>
  );
}
