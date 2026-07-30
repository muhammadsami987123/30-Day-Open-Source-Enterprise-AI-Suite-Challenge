import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Refund policy",
  description:
    "How cancellations, pro-rata refunds and billing disputes work on paid plans.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "demo-notice",
    heading: "This build does not charge you",
    body: (
      <>
        <p>
          No payment processor is connected to this open-source demo. The
          checkout page validates a card form and stops — nothing is billed, so
          there is nothing to refund.
        </p>
        <p>
          The policy below describes how billing would work on a hosted
          commercial deployment, and is the policy you should adapt if you
          self-host and charge your own customers.
        </p>
      </>
    ),
  },
  {
    id: "free-plan",
    heading: "The free plan stays free",
    body: (
      <p>
        Starter has no card on file and no trial that converts silently. If you
        never upgrade, you are never charged, and you can keep using it
        indefinitely within its limits.
      </p>
    ),
  },
  {
    id: "cancellation",
    heading: "Cancelling a paid plan",
    body: (
      <>
        <p>
          Cancel at any time from your account. Your assistant keeps working
          until the end of the period you already paid for, then drops to the
          free plan rather than switching off.
        </p>
        <ul>
          <li>
            <strong>Monthly plans:</strong> the unused remainder of the current
            month is refunded pro rata.
          </li>
          <li>
            <strong>Yearly plans:</strong> the unused whole months are refunded
            pro rata; the current partial month is not.
          </li>
          <li>
            <strong>Downgrades</strong> take effect at the next renewal, and the
            difference is credited.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "full-refunds",
    heading: "When we refund in full",
    body: (
      <>
        <ul>
          <li>
            <strong>Within 14 days of a first paid subscription</strong> — no
            reason needed.
          </li>
          <li>
            <strong>Duplicate or accidental charge</strong> — refunded as soon as
            we can confirm it.
          </li>
          <li>
            <strong>An outage that made the assistant unusable</strong> for a
            meaningful part of the billing period.
          </li>
          <li>
            <strong>A billing error on our side</strong> — including a charge
            after a cancellation was requested.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "exclusions",
    heading: "What is not refundable",
    body: (
      <>
        <ul>
          <li>
            Periods already used in full, beyond the 14-day window.
          </li>
          <li>
            Accounts suspended for breaching the{" "}
            <a href="/terms">terms of service</a>, including abuse or automated
            scraping.
          </li>
          <li>
            Dissatisfaction with an answer the model produced, where the service
            itself was operating normally. Model output is probabilistic — test
            on the free plan before you pay.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-to-request",
    heading: "How to request a refund",
    body: (
      <>
        <p>
          Email{" "}
          <a href="mailto:m.samiwaseem1234@gmail.com">
            m.samiwaseem1234@gmail.com
          </a>{" "}
          from the address on the account, with the invoice number and a one-line
          reason.
        </p>
        <p>
          We aim to respond within two business days. Approved refunds return to
          the original payment method and typically settle in 5–10 business days,
          depending on your bank.
        </p>
      </>
    ),
  },
  {
    id: "disputes",
    heading: "Disputes",
    body: (
      <p>
        Please contact us before opening a chargeback — it is almost always
        faster. If we cannot resolve it, you keep every right you have under the
        consumer law that applies where you live.
      </p>
    ),
  },
];

export default function RefundsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Refund <span className="italic text-clay">policy</span>
        </>
      }
      lead="Cancel whenever you like, get the unused portion back, and never argue with us about a duplicate charge."
      updated="28 July 2026"
      sections={SECTIONS}
      related={{ href: "/terms", label: "Read the terms of service →" }}
    />
  );
}
