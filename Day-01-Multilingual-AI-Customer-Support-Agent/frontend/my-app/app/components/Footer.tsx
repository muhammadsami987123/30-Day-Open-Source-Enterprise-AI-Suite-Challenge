export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-slate-500">
          © 2026 SupportAgent · Day 1 of the 30-Day AI Suite Challenge
        </p>
        <div className="flex items-center gap-5 text-sm text-slate-500">
          <a
            href="https://github.com/muhammadsami987123"
            className="hover:text-slate-900"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://muhammad-sami.vercel.app"
            className="hover:text-slate-900"
            target="_blank"
            rel="noopener noreferrer"
          >
            Portfolio
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-sami--"
            className="hover:text-slate-900"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
