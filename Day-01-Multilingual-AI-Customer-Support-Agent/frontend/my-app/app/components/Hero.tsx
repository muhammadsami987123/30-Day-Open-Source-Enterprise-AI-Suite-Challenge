"use client";

// Dependency-free 3D hero: a CSS-transform rotating cube + floating glow orbs.
function Cube() {
  const faces = [
    { t: "rotateY(0deg) translateZ(70px)", label: "🛒" },
    { t: "rotateY(90deg) translateZ(70px)", label: "📦" },
    { t: "rotateY(180deg) translateZ(70px)", label: "💬" },
    { t: "rotateY(270deg) translateZ(70px)", label: "🌍" },
    { t: "rotateX(90deg) translateZ(70px)", label: "✨" },
    { t: "rotateX(-90deg) translateZ(70px)", label: "🚀" },
  ];
  return (
    <div className="scene-3d relative h-[140px] w-[140px]">
      <div
        className="animate-spin-slow relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {faces.map((f, i) => (
          <div
            key={i}
            className="cube-face flex items-center justify-center rounded-2xl border border-indigo-200 bg-white/70 text-4xl shadow-lg backdrop-blur"
            style={{ transform: f.t }}
          >
            {f.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-glow absolute -left-20 top-10 h-72 w-72 rounded-full bg-indigo-300/40 blur-3xl" />
        <div className="animate-glow absolute right-0 top-40 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
            🌍 Multilingual · Powered by gpt-4o
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Test Your E-Commerce Platform
          </h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-600">
            A specialized AI support agent that resolves order, shipping,
            returns, and product questions — automatically, in your customer&apos;s
            own language.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#demo"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-brand-600"
            >
              Try the demo
            </a>
            <a
              href="#features"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              See features
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="animate-float">
            <Cube />
          </div>
        </div>
      </div>
    </section>
  );
}
