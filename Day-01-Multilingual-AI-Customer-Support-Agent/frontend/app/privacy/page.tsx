import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What data the AI shopping assistant collects, where it is stored, and who it is shared with.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "summary",
    heading: "The short version",
    body: (
      <>
        <ul>
          <li>
            <strong>Account data:</strong> your email address and a bcrypt hash
            of your password. Nothing else is required.
          </li>
          <li>
            <strong>Conversations:</strong> stored in your own browser, not on
            our servers.
          </li>
          <li>
            <strong>Messages and images</strong> are sent to our model provider
            so the assistant can reply.
          </li>
          <li>
            <strong>No advertising, no tracking pixels, no data sale.</strong>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "collected",
    heading: "What we collect",
    body: (
      <>
        <p>
          <strong>When you create an account:</strong> your email address, a
          hashed password, and the time the account was created. Passwords are
          hashed with bcrypt and are never stored or logged in readable form.
        </p>
        <p>
          <strong>When you chat:</strong> the text of your questions and any
          images you attach. These are processed to generate a reply.
        </p>
        <p>
          <strong>When you reset a password:</strong> a single-use token with a
          short expiry, linked to your account and invalidated once used.
        </p>
        <p>
          <strong>Server logs:</strong> standard request logs — path, status
          code, timestamp — used to diagnose errors.
        </p>
      </>
    ),
  },
  {
    id: "storage",
    heading: "Where it is stored",
    body: (
      <>
        <p>
          Account records live in a small database on the server running the
          backend. Your conversation history, attachments preview, and free-question
          count live in your browser&apos;s local storage.
        </p>
        <p>
          Because the transcript is local, clearing your browser storage deletes
          it permanently, and we cannot recover it for you.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    heading: "Who else sees your messages",
    body: (
      <>
        <p>
          To generate answers we send your messages, and any attached images, to
          our model provider (OpenAI). Their handling of that data is governed by
          their own terms and privacy policy.
        </p>
        <p>
          When a question needs current information, the assistant may issue a
          web search query derived from your question. Send no confidential
          information you would not want included in such a query.
        </p>
        <p>We do not sell or rent your data to anyone.</p>
      </>
    ),
  },
  {
    id: "images",
    heading: "Images you upload",
    body: (
      <>
        <p>
          Uploads are limited to PNG and JPG files under 2 MB and are validated
          before processing. They are encoded, passed to the model with your
          message, and not retained on our servers afterwards.
        </p>
        <p>
          Please redact card numbers and ID documents before uploading a
          screenshot. The assistant does not need them.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies and local storage",
    body: (
      <>
        <p>
          We do not use advertising or analytics cookies. The site uses
          browser local storage for two things: your signed-in session token and
          your conversation history.
        </p>
        <p>
          Both are first-party, functional, and removable at any time by signing
          out or clearing site data.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    heading: "Your choices",
    body: (
      <>
        <ul>
          <li>
            <strong>Use it without an account</strong> — guests can try the
            assistant before signing up.
          </li>
          <li>
            <strong>Delete your history</strong> — clear your browser storage
            for this site.
          </li>
          <li>
            <strong>Delete your account</strong> — email us and the record is
            removed.
          </li>
          <li>
            <strong>Get a copy of your data</strong> — ask, and we will send what
            we hold, which is your email and account timestamps.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "children",
    heading: "Children",
    body: (
      <p>
        The service is not directed at children under 13, and we do not knowingly
        collect their data. If you believe a child has created an account, contact
        us and we will remove it.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Changes and contact",
    body: (
      <>
        <p>
          If this policy changes materially, the &ldquo;last updated&rdquo; date
          on this page changes with it.
        </p>
        <p>
          Privacy questions and deletion requests:{" "}
          <a href="mailto:m.samiwaseem1234@gmail.com">
            m.samiwaseem1234@gmail.com
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Privacy <span className="italic text-clay">policy</span>
        </>
      }
      lead="A small project that collects very little. Here is exactly what that means, without the boilerplate."
      updated="28 July 2026"
      sections={SECTIONS}
      related={{ href: "/terms", label: "Read the terms of service →" }}
    />
  );
}
