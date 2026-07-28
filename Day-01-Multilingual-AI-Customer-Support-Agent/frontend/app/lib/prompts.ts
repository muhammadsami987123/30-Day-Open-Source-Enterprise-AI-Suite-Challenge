export interface PromptTemplate {
  id: string;
  title: string;
  category: "Discovery" | "Recommendation" | "Support" | "Merchandising";
  summary: string;
  /** Sent to this assistant when reused. */
  prompt: string;
  /** Portable version to paste into another AI tool. */
  portable: string;
}

export const PROMPT_CATEGORIES = [
  "Discovery",
  "Recommendation",
  "Support",
  "Merchandising",
] as const;

export const PROMPT_LIBRARY: PromptTemplate[] = [
  {
    id: "find-by-occasion",
    title: "Find products by occasion",
    category: "Discovery",
    summary:
      "Turns a vague, human request into a shortlist with reasons attached.",
    prompt:
      "I need an outfit for an outdoor summer wedding in Karachi. Budget under 15,000 PKR. Show me three options and explain why each works.",
    portable:
      "You are a shopping assistant for an online clothing store. A customer needs an outfit for {OCCASION} in {CITY} with a budget under {BUDGET}. Recommend exactly three products from the catalogue. For each, give the name, price, and one sentence on why it suits the occasion and climate. Ask a clarifying question only if size or gender is missing.",
  },
  {
    id: "compare-two",
    title: "Compare two products",
    category: "Recommendation",
    summary: "Side-by-side reasoning that ends in an actual recommendation.",
    prompt:
      "Compare the two wireless earbuds you carry under 10,000 PKR. Which one is better for daily commuting and why?",
    portable:
      "You are a shopping assistant. Compare {PRODUCT_A} and {PRODUCT_B} for a customer whose main use case is {USE_CASE}. Produce a short table of the three differences that matter for that use case, then state a single clear recommendation and the one trade-off they accept by choosing it. Never claim a spec you were not given.",
  },
  {
    id: "size-guidance",
    title: "Size and fit guidance",
    category: "Recommendation",
    summary: "Reduces the biggest driver of returns: ordering the wrong size.",
    prompt:
      "I'm 5'9\" and usually wear a medium but between brands it varies. Which size should I order in your slim-fit shirts?",
    portable:
      "You are a sizing advisor for an apparel store. Using the size chart provided, recommend a size for a customer who is {HEIGHT}, {WEIGHT}, and normally wears {USUAL_SIZE}. State the recommended size, note whether the item runs small or large, and mention the return window. If the chart does not cover their measurements, say so instead of guessing.",
  },
  {
    id: "order-status",
    title: "Order status in any language",
    category: "Support",
    summary: "Detects the customer's language and answers in it.",
    prompt: "Mera order #12345 kab tak aayega? Main Lahore mein hoon.",
    portable:
      "You are a customer support agent for an e-commerce store. Answer the customer's question about order {ORDER_ID} in the same language they wrote in. Give the current status, the expected delivery window, and the single next step they should take. If you do not have the order data, say so and ask for the order number and email.",
  },
  {
    id: "return-request",
    title: "Handle a return request",
    category: "Support",
    summary: "Walks the customer through policy without sounding like policy.",
    prompt:
      "The jacket I received has a broken zip. I bought it eleven days ago. What are my options?",
    portable:
      "You are a returns specialist. A customer reports {ISSUE} with an item purchased {DAYS_AGO} days ago. Using the return policy provided, explain in plain language whether they qualify, what happens next, and how long a refund takes. Be warm but do not promise anything the policy does not allow. Offer a replacement first when the item is faulty.",
  },
  {
    id: "read-screenshot",
    title: "Read an attached screenshot",
    category: "Support",
    summary: "Customers send pictures, not paragraphs. This reads them.",
    prompt:
      "I've attached a screenshot of the error I get at checkout. What went wrong and how do I fix it?",
    portable:
      "You are a support agent with vision. The customer has attached an image related to {CONTEXT}. Describe only what you can actually see in the image, state the most likely cause, and give numbered steps to resolve it. If the image is unreadable or does not show the problem, ask for a clearer one rather than speculating.",
  },
  {
    id: "upsell-bundle",
    title: "Suggest a natural bundle",
    category: "Merchandising",
    summary: "Attach-rate lift that reads as helpful rather than pushy.",
    prompt:
      "I'm buying the espresso machine in my cart. What else do I actually need to get started?",
    portable:
      "You are a shopping assistant. The customer is buying {PRODUCT}. Suggest at most two genuinely complementary items they will need to use it properly, with the reason for each. Do not suggest anything they likely already own, and do not suggest an item purely because it is expensive. Include the total added cost.",
  },
  {
    id: "back-in-stock",
    title: "Out of stock recovery",
    category: "Merchandising",
    summary: "Saves the sale when the exact item isn't available.",
    prompt: "The blue running shoes in size 42 are sold out. What now?",
    portable:
      "You are a shopping assistant. The customer wants {PRODUCT} in {VARIANT}, which is out of stock. Offer, in order: the closest in-stock alternative with the reason it is comparable, the restock date if known, and a back-in-stock notification. Keep it to three short sentences and never invent a restock date.",
  },
];

export const CAPABILITIES = [
  {
    title: "Multilingual by default",
    body: "Detects the language of each message and replies in it — Urdu, Spanish, Arabic, Hindi, French, English and more. No locale setting to configure.",
    status: "Live" as const,
  },
  {
    title: "Vision on attachments",
    body: "Reads PNG and JPG uploads up to 2 MB, so customers can send a screenshot of a checkout error or a photo of a damaged item.",
    status: "Live" as const,
  },
  {
    title: "Live web search",
    body: "Calls a search tool when a question needs current information, then continues the same streamed reply with what it found.",
    status: "Live" as const,
  },
  {
    title: "Streaming responses",
    body: "Tokens arrive as they are generated, so the first words appear in well under a second instead of after a full paragraph.",
    status: "Live" as const,
  },
  {
    title: "Scope guardrails",
    body: "Constrained to orders, shipping, returns, payments and products. The API rejects client-supplied system roles, so the scope cannot be argued away.",
    status: "Live" as const,
  },
  {
    title: "Catalogue grounding",
    body: "Point the assistant at your product feed so recommendations cite real SKUs, prices and stock levels.",
    status: "Planned" as const,
  },
];

export const TRAINING_STEPS = [
  {
    step: "01",
    title: "Base model",
    body: "A frontier language model provides the reasoning, multilingual coverage and vision. No fine-tuning required.",
  },
  {
    step: "02",
    title: "System instructions",
    body: "A server-side prompt defines the assistant's role, tone and hard boundaries. It is never sent from the browser, so a customer cannot overwrite it.",
  },
  {
    step: "03",
    title: "Tools",
    body: "Web search is registered as a callable function. The model decides when to use it; results are fed back before the reply continues.",
  },
  {
    step: "04",
    title: "Your context",
    body: "Add your policies, catalogue and tone of voice. The assistant grounds its answers in what you supply rather than general internet knowledge.",
  },
];
