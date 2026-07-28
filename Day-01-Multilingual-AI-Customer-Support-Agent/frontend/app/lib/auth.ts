"use client";

export interface AuthUser {
  name: string;
  email: string;
}

export interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
}

const STORAGE_KEY = "mcsa.auth.v1";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export function loadAuth(): AuthState {
  if (typeof window === "undefined") return { accessToken: null, user: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { accessToken: null, user: null };
    return JSON.parse(raw) as AuthState;
  } catch {
    return { accessToken: null, user: null };
  }
}

export function saveAuth(state: AuthState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearAuth(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function isAuthenticated(state: AuthState): boolean {
  return Boolean(state.accessToken && state.user);
}

async function request(endpoint: string, body: object) {
  const res = await fetch(`${API_URL}/api/auth/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const payload = await res.json();
  if (!res.ok) {
    throw new Error(payload.detail || payload.message || "Request failed.");
  }

  return payload;
}

export async function login(email: string, password: string): Promise<AuthState> {
  const payload = await request("login", { email, password });
  return {
    accessToken: payload.access_token,
    user: payload.user,
  };
}

export async function signup(name: string, email: string, password: string): Promise<AuthState> {
  const payload = await request("signup", { name, email, password });
  return {
    accessToken: payload.access_token,
    user: payload.user,
  };
}

export async function requestPasswordReset(email: string): Promise<{ message: string; debug_token: string | null }> {
  return await request("password-reset/request", { email });
}

export async function confirmPasswordReset(token: string, newPassword: string): Promise<{ message: string }> {
  return await request("password-reset/confirm", { token, new_password: newPassword });
}
