import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that apply when you use the multilingual AI customer support agent demo.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    heading: "Using this service",
    body: (
      <>
        <p>
          By opening the chat or creating an account you agree to these terms. If
          you do not agree, please do not use the service.
        </p>
        <p>
          This is an open-source demonstration project built as Day 1 of a
          30-day challenge. It is offered as-is, without a service-level
          agreement or uptime guarantee.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    heading: "Accounts and free questions",
    body: (
      <>
        <p>
          You can ask three questions as a guest. Beyond that you need an
          account, which requires only an email address and a password.
        </p>
        <ul>
          <li>
            You are responsible for keeping your password confidential and for
            activity under your account.
          </li>
          <li>
            Provide an email address you actually control — password resets are
            sent there.
          </li>
          <li>
            We may suspend accounts used for abuse, automated scraping, or
            attempts to break the service.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    body: (
      <>
        <p>The agent exists to answer e-commerce support questions. Do not:</p>
        <ul>
          <li>
            Attempt to bypass its scope or extract its system instructions
            through prompt injection.
          </li>
          <li>
            Submit unlawful, harassing, or infringing content, or images you do
            not have the right to share.
          </li>
          <li>
            Upload personal data belonging to other people — including
            screenshots containing someone else&apos;s card numbers or ID
            documents.
          </li>
          <li>
            Overload the service with automated traffic or use it to build a
            competing dataset.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "ai-output",
    heading: "AI-generated answers",
    body: (
      <>
        <p>
          Replies are produced by a large language model. They can be incomplete
          or wrong, even when they sound confident.
        </p>
        <p>
          <strong>
            Do not rely on the agent for decisions about money, legal
            obligations, health, or safety.
          </strong>{" "}
          For anything consequential, confirm with a human. Where the agent uses
          web search, the accuracy of the underlying source is outside our
          control.
        </p>
      </>
    ),
  },
  {
    id: "content",
    heading: "Your content",
    body: (
      <>
        <p>
          You keep ownership of the messages and images you send. You grant us
          the limited permission needed to process them so the agent can reply —
          which includes sending them to the model provider.
        </p>
        <p>
          Conversation history is stored in your own browser, not on our
          servers. Clearing your browser storage deletes it.
        </p>
      </>
    ),
  },
  {
    id: "open-source",
    heading: "Open source and licensing",
    body: (
      <>
        <p>
          The source code is published on{" "}
          <a
            href="https://github.com/muhammadsami987123"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          and may be used under the licence stated in the repository. These terms
          govern the hosted demo, not your own self-hosted copy.
        </p>
        <p>
          If you self-host, you are responsible for your own API keys, secrets,
          and compliance obligations.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    heading: "Disclaimers and liability",
    body: (
      <>
        <p>
          The service is provided &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo;, without warranties of any kind. We do not promise it
          will be uninterrupted, error-free, or fit for a particular purpose.
        </p>
        <p>
          To the fullest extent permitted by law, we are not liable for indirect,
          incidental, or consequential losses, including lost profits or lost
          data, arising from your use of the service.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    heading: "Changes and contact",
    body: (
      <>
        <p>
          These terms may change as the project develops. Material changes will
          be reflected in the &ldquo;last updated&rdquo; date on this page.
        </p>
        <p>
          Questions about these terms can go to{" "}
          <a href="mailto:m.samiwaseem1234@gmail.com">
            m.samiwaseem1234@gmail.com
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Terms of <span className="italic text-clay">service</span>
        </>
      }
      lead="What you can expect from this service, and what we expect from you. Short, because the project is small."
      updated="28 July 2026"
      sections={SECTIONS}
      related={{ href: "/privacy", label: "Read the privacy policy →" }}
    />
  );
}
