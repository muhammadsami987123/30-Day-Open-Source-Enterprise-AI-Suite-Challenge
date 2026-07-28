import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Multilingual AI Customer Support Agent",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
