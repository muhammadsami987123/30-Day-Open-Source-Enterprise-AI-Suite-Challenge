import type { CodeSample } from "../components/CodeTabs";

export const INTEGRATION_SAMPLES: CodeSample[] = [
  {
    id: "embed",
    label: "Embed",
    language: "html",
    code: `<!-- Paste before </body> on any storefront template -->
<script
  src="https://cdn.shopsense.dev/widget.js"
  data-store="your-store-id"
  data-position="bottom-right"
  data-greeting="Looking for something?"
  defer
></script>`,
  },
  {
    id: "rest",
    label: "REST",
    language: "bash",
    code: `curl -N http://localhost:8000/api/chat \\
  -H "Content-Type: application/json" \\
  -d '{
    "messages": [
      { "role": "user", "content": "Mera order #12345 kab aayega?" }
    ]
  }'

# Responds as a text/event-stream — tokens arrive as they are generated.`,
  },
  {
    id: "node",
    label: "Node",
    language: "javascript",
    code: `const response = await fetch("http://localhost:8000/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: [{ role: "user", content: "Which size should I order?" }],
  }),
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  process.stdout.write(decoder.decode(value));
}`,
  },
  {
    id: "python",
    label: "Python",
    language: "python",
    code: `import httpx

payload = {
    "messages": [
        {"role": "user", "content": "Is the bomber jacket in stock in medium?"}
    ]
}

with httpx.stream("POST", "http://localhost:8000/api/chat", json=payload) as r:
    r.raise_for_status()
    for chunk in r.iter_text():
        print(chunk, end="", flush=True)`,
  },
  {
    id: "vision",
    label: "With image",
    language: "javascript",
    code: `// 1. Upload the screenshot — returns a validated data URL.
const form = new FormData();
form.append("file", file); // PNG or JPG, under 2 MB

const { data_url } = await fetch("http://localhost:8000/api/upload", {
  method: "POST",
  body: form,
}).then((r) => r.json());

// 2. Send it alongside the question.
await fetch("http://localhost:8000/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: [
      {
        role: "user",
        content: "This is the error I get at checkout — what's wrong?",
        images: [data_url],
      },
    ],
  }),
});`,
  },
];
