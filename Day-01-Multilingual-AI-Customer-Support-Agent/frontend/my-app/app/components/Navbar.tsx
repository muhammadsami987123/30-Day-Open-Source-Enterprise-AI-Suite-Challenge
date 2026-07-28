"use client";

interface NavbarProps {
  isAuthenticated: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export default function Navbar({
  isAuthenticated,
  onLoginClick,
  onLogoutClick,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white font-bold">
            AI
          </span>
          <span className="text-lg font-semibold tracking-tight">
            SupportAgent
          </span>
        </a>

        <div className="flex items-center gap-6">
          <a
            href="#demo"
            className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block"
          >
            Demo
          </a>
          <a
            href="#features"
            className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block"
          >
            Features
          </a>
          {isAuthenticated ? (
            <button
              onClick={onLogoutClick}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Sign out
            </button>
          ) : (
            <button
              onClick={onLoginClick}
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Sign in
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
