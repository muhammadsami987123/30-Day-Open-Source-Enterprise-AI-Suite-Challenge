# Changelog

All notable changes to this repository are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added — Day 1: Multilingual AI Shopping Assistant (ShopSense)
- **Assistant** — streaming `gpt-4o` chat with automatic language detection,
  commerce-only guardrails, image understanding (PNG/JPG ≤ 2 MB), and an optional
  Tavily-backed `web_search` tool that degrades gracefully without a key.
- **Auth** — email/password accounts with bcrypt hashing, signed JWTs, and
  single-use expiring password-reset tokens.
- **Gated workspace** at `/dashboard` — chat surface, an 8-template prompt
  library with portable versions for other AI tools, and training/capability panels.
- **Marketing site** — hero, live demo, features, how-it-works, testimonials and
  API integration sections.
- **Platform pages** — pricing, checkout, integrations, security, about, founder,
  contact, 404, and the legal set (terms, privacy, cookies, refunds).

### Fixed — Day 1
- Auth was returning `400` on every signup: `passlib` is incompatible with
  bcrypt 5.x (`module 'bcrypt' has no attribute '__about__'`). Dropped `passlib`
  and call `bcrypt` directly.
- Password reset updated the wrong account when a SQL join collided on `id`.
- Removed the hardcoded fallback JWT secret; an unset `JWT_SECRET` now generates
  an ephemeral key and warns at startup rather than shipping a known one.
- `/api/chat` now rejects a client-supplied `system` role with `422`, so the
  commerce scope cannot be overwritten from the browser.

### Added
- Initial repository setup for the **30-Day Open-Source Enterprise AI Suite Challenge**.
- Root `README.md` with project overview and 30-day roadmap.
- Community health files: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`.
- Open-source scaffolding: `LICENSE` (MIT), `.gitignore`, `.editorconfig`.
- GitHub templates: issue templates, pull request template.
- Continuous Integration workflow and Dependabot configuration.

---

> Individual daily projects (`Day-XX-*`) will be logged here as they are added.
