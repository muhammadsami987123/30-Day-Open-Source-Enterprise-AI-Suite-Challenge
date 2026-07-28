import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SupportAgent — Multilingual AI Customer Support",
    template: "%s · SupportAgent",
  },
  description:
    "A specialized AI customer-support agent for e-commerce platforms. Answers order, shipping, returns and product queries in any language, powered by OpenAI gpt-4o.",
  keywords: [
    "AI customer support",
    "multilingual chatbot",
    "e-commerce support agent",
    "gpt-4o",
    "Next.js",
    "FastAPI",
  ],
  authors: [{ name: "Muhammad Sami", url: "https://muhammad-sami.vercel.app" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f4ee",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
