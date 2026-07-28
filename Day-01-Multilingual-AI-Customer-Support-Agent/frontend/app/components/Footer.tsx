import Link from "next/link";
import { GithubIcon, LinkedinIcon, XIcon } from "./icons";

const SITEMAP = [
  {
    heading: "Product",
    links: [
      { href: "/dashboard", label: "Workspace" },
      { href: "/#features", label: "Features" },
      { href: "/#demo", label: "Live demo" },
      { href: "/pricing", label: "Pricing" },
      { href: "/integrations", label: "Integrations" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/founder", label: "Founder" },
      { href: "/contact", label: "Contact" },
      { href: "/security", label: "Security" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/terms", label: "Terms of service" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/cookies", label: "Cookie policy" },
      { href: "/refunds", label: "Refund policy" },
    ],
  },
];

const SOCIALS = [
  {
    href: "https://github.com/muhammadsami987123",
    label: "GitHub",
    Icon: GithubIcon,
  },
  {
    href: "https://www.linkedin.com/in/muhammad-sami--",
    label: "LinkedIn",
    Icon: LinkedinIcon,
  },
  { href: "https://x.com/MSAMIWASEEM1", label: "X", Icon: XIcon },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-rule bg-paper-2">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="font-display text-2xl text-ink">
              Shop<span className="italic text-clay">Sense</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-3">
              Build an AI shopping assistant for your store — multilingual,
              guardrailed, and embeddable in one line of script.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-rule-strong text-ink-2 transition hover:border-clay hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {SITEMAP.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <h2 className="eyebrow">{group.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded text-sm text-ink-2 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-rule pt-6 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ShopSense. Day 1 of the 30-Day AI Suite Challenge.</p>
          <p className="font-mono text-xs">
            Built by{" "}
            <a
              href="https://muhammad-sami.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded text-ink underline decoration-clay decoration-2 underline-offset-4 transition hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              Muhammad Sami
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
