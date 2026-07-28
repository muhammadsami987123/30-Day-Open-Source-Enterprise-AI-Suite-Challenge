import Link from "next/link";
import {
  ArrowRightIcon,
  BoltIcon,
  BoxIcon,
  CartIcon,
  ChatIcon,
  GlobeIcon,
  ImageIcon,
  SearchIcon,
} from "./icons";

const CUBE_FACES = [
  { transform: "rotateY(0deg) translateZ(64px)", Icon: CartIcon },
  { transform: "rotateY(90deg) translateZ(64px)", Icon: BoxIcon },
  { transform: "rotateY(180deg) translateZ(64px)", Icon: ChatIcon },
  { transform: "rotateY(270deg) translateZ(64px)", Icon: GlobeIcon },
  { transform: "rotateX(90deg) translateZ(64px)", Icon: SearchIcon },
  { transform: "rotateX(-90deg) translateZ(64px)", Icon: ImageIcon },
];

const LANGUAGES = [
  "English",
  "اردو",
  "Español",
  "العربية",
  "Français",
  "Deutsch",
  "हिन्दी",
  "中文",
  "Português",
  "Türkçe",
];

function Cube() {
  return (
    <div className="scene-3d relative h-[128px] w-[128px]">
      <div
        className="animate-spin-slow relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {CUBE_FACES.map(({ transform, Icon }, index) => (
          <div
            key={index}
            className="cube-face flex items-center justify-center rounded-2xl border border-rule-strong bg-card/90 text-clay shadow-[0_8px_30px_rgb(23_21_15/0.08)] backdrop-blur"
            style={{ transform }}
          >
            <Icon className="h-9 w-9" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-rule">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-lines absolute inset-0" />
        <div className="halo animate-pulse-soft absolute -left-32 top-0 h-[26rem] w-[26rem]" />
        <div className="halo animate-pulse-soft absolute -right-24 bottom-0 h-[22rem] w-[22rem]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid items-center gap-14 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow animate-rise inline-flex items-center gap-2">
              <BoltIcon className="h-3.5 w-3.5 text-clay" />
              Day 01 · Powered by gpt-4o
            </p>

            <h1 className="animate-rise delay-1 mt-5 font-display text-5xl leading-[0.98] text-ink sm:text-7xl">
              Test your
              <br />
              e-commerce
              <br />
              <span className="italic text-clay">support desk</span>
            </h1>

            <p className="animate-rise delay-2 mt-7 max-w-md text-lg leading-relaxed text-ink-2">
              An AI agent that resolves order, shipping, returns and product
              questions — automatically, in your customer&apos;s own language.
            </p>

            <div className="animate-rise delay-3 mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/chat"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-paper transition hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                Open the chatbot
                <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#demo"
                className="inline-flex h-12 items-center rounded-full border border-rule-strong bg-card px-6 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                Try it inline
              </a>
            </div>

            <dl className="animate-rise delay-4 mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-rule pt-7">
              {[
                { value: "40+", label: "Languages" },
                { value: "3", label: "Free questions" },
                { value: "2 MB", label: "Image limit" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-3xl text-ink">
                    {stat.value}
                  </dd>
                  <dt className="eyebrow mt-1">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="animate-float">
              <Cube />
            </div>
          </div>
        </div>
      </div>

      {/* Language marquee */}
      <div className="relative flex overflow-hidden border-t border-rule bg-paper-2 py-3">
        <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
          {[...LANGUAGES, ...LANGUAGES].map((language, index) => (
            <span
              key={index}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-ink-3"
            >
              {language}
              <span className="text-clay" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
