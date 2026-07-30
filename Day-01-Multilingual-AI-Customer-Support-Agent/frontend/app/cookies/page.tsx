import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie policy",
  description:
    "The browser storage this platform uses, why it is needed, and how to clear it.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "summary",
    heading: "No tracking cookies",
    body: (
      <>
        <p>
          We do not use advertising cookies, analytics cookies, or third-party
          trackers. There is no consent banner because there is nothing to
          consent to.
        </p>
        <p>
          What we do use is browser <strong>local storage</strong> and{" "}
          <strong>session storage</strong> — first-party, functional, and
          entirely under your control.
        </p>
      </>
    ),
  },
  {
    id: "what-we-store",
    heading: "What is stored, and why",
    body: (
      <>
        <ul>
          <li>
            <strong>Session token</strong> — keeps you signed in between page
            loads. Without it you would log in on every navigation.
          </li>
          <li>
            <strong>Conversation history</strong> — your transcript with the
            assistant, kept locally so it survives a refresh. It is not uploaded
            to us.
          </li>
          <li>
            <strong>Free-question counter</strong> — tracks how many of the three
            guest questions you have used.
          </li>
          <li>
            <strong>Return path</strong> — remembers which page you were heading
            to when you were asked to sign in. Cleared as soon as it is used.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "lifetime",
    heading: "How long it lasts",
    body: (
      <>
        <p>
          Local storage persists until you clear it or sign out. Session storage
          — used only for the return path — is discarded when you close the tab.
        </p>
        <p>
          Signing out removes both the session token and the stored conversation.
        </p>
      </>
    ),
  },
  {
    id: "clearing",
    heading: "How to clear it",
    body: (
      <>
        <ul>
          <li>
            <strong>Easiest:</strong> sign out. That clears the session and the
            transcript.
          </li>
          <li>
            <strong>Thorough:</strong> clear site data for this domain in your
            browser settings, under Privacy or Site Settings.
          </li>
          <li>
            <strong>Private browsing:</strong> use an incognito window and
            everything is discarded when you close it.
          </li>
        </ul>
        <p>
          Clearing storage permanently deletes your conversation history. We hold
          no copy to restore.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    heading: "Third-party storage",
    body: (
      <>
        <p>
          The site loads web fonts from Google Fonts. Fonts are served as static
          files and are not used to set identifying cookies.
        </p>
        <p>
          If you embed the assistant widget on your own storefront, it uses the
          same functional storage on your visitors&apos; browsers. Reflect that in
          your own cookie notice.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Questions",
    body: (
      <p>
        Anything unclear here can go to{" "}
        <a href="mailto:m.samiwaseem1234@gmail.com">
          m.samiwaseem1234@gmail.com
        </a>
        .
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Cookie <span className="italic text-clay">policy</span>
        </>
      }
      lead="Four pieces of functional browser storage, no trackers, and a clear way to remove all of it."
      updated="28 July 2026"
      sections={SECTIONS}
      related={{ href: "/privacy", label: "Read the privacy policy →" }}
    />
  );
}
