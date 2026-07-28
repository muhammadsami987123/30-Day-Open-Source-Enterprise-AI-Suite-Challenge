"use client";

import type { ChatMessage } from "./session";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg"];
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

// Validate an image client-side before dispatching to the backend.
export function validateImage(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Only PNG or JPG/JPEG images are allowed.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Image must be under 2 MB.";
  }
  return null;
}

// Stream a chat reply from the FastAPI backend, invoking onToken per chunk.
export async function streamChat(
  messages: ChatMessage[],
  onToken: (chunk: string) => void,
  signal?: AbortSignal
): Promise<void> {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!res.ok || !res.body) {
    throw new Error(`Chat request failed (${res.status}).`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      if (chunk) onToken(chunk);
    }
    const tail = decoder.decode();
    if (tail) onToken(tail);
  } finally {
    reader.releaseLock();
  }
}

// Upload an image and get back a data URL the model can actually read.
export async function uploadImage(
  file: File,
  signal?: AbortSignal
): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API_URL}/api/upload`, {
    method: "POST",
    body: form,
    signal,
  });
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(detail.detail ?? "Upload failed.");
  }
  const payload = await res.json();
  return payload.data_url as string;
}
