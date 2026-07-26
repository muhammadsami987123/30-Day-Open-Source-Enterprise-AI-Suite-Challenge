# Security Policy

## Supported Versions

This repository is an active, rolling challenge. Security fixes are applied to
the `main` branch. Individual `Day-XX-*` projects are maintained on a
best-effort basis.

## Reporting a Vulnerability

If you discover a security vulnerability, **please do not open a public issue.**

Instead, report it privately by emailing:

📧 **m.samiwaseem1234@gmail.com**

Please include:

- A description of the vulnerability
- Steps to reproduce
- The affected project folder (e.g. `Day-01-...`)
- Any potential impact

You can expect an initial response within **72 hours**. Once the issue is
confirmed, a fix will be prioritized and you will be credited (unless you prefer
to remain anonymous).

## Best Practices for This Repo

- Never commit real API keys or secrets — use `.env` (git-ignored) and provide
  a `.env.example`.
- Rotate any credential that is accidentally exposed.
- Keep dependencies up to date (Dependabot is enabled where applicable).

Thank you for helping keep this project and its users safe. 🔐
