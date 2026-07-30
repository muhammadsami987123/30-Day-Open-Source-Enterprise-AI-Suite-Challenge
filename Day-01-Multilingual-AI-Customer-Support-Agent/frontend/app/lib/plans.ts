export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  highlight?: boolean;
  cta: string;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For a single store finding its feet.",
    monthly: 0,
    yearly: 0,
    cta: "Start free",
    features: [
      "1 assistant",
      "500 conversations / month",
      "Multilingual replies",
      "Prompt library",
      "Community support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For stores where support is a real cost.",
    monthly: 29,
    yearly: 290,
    highlight: true,
    cta: "Choose Growth",
    features: [
      "3 assistants",
      "10,000 conversations / month",
      "Image understanding",
      "Live web search",
      "Catalogue grounding",
      "Custom tone and policies",
      "Email support",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    tagline: "For multi-brand and high-volume merchants.",
    monthly: 99,
    yearly: 990,
    cta: "Choose Scale",
    features: [
      "Unlimited assistants",
      "100,000 conversations / month",
      "Priority streaming capacity",
      "Handoff to a human agent",
      "Conversation analytics",
      "SSO and audit log",
      "Priority support",
    ],
  },
];

export const COMPARISON: {
  feature: string;
  starter: string;
  growth: string;
  scale: string;
}[] = [
  {
    feature: "Assistants",
    starter: "1",
    growth: "3",
    scale: "Unlimited",
  },
  {
    feature: "Conversations / month",
    starter: "500",
    growth: "10,000",
    scale: "100,000",
  },
  {
    feature: "Languages",
    starter: "All",
    growth: "All",
    scale: "All",
  },
  {
    feature: "Image understanding",
    starter: "—",
    growth: "Included",
    scale: "Included",
  },
  {
    feature: "Live web search",
    starter: "—",
    growth: "Included",
    scale: "Included",
  },
  {
    feature: "Catalogue grounding",
    starter: "—",
    growth: "Included",
    scale: "Included",
  },
  {
    feature: "Human handoff",
    starter: "—",
    growth: "—",
    scale: "Included",
  },
  {
    feature: "Analytics",
    starter: "—",
    growth: "Basic",
    scale: "Full",
  },
  {
    feature: "SSO and audit log",
    starter: "—",
    growth: "—",
    scale: "Included",
  },
  {
    feature: "Support",
    starter: "Community",
    growth: "Email",
    scale: "Priority",
  },
];

export function findPlan(id: string | null): Plan {
  return PLANS.find((plan) => plan.id === id) ?? PLANS[1];
}
