# Contributing Guide

First off, thank you for taking the time to contribute! 🎉 This repository hosts the **30-Day Open-Source Enterprise AI Suite Challenge**, and community input makes it better.

## 📌 Repository Layout

Each day of the challenge lives in its own `Day-XX-*` folder and is a self-contained project. Please keep contributions scoped to a single project folder unless you are improving shared root-level files.

## 🛠️ How to Contribute

1. **Fork** the repository.
2. **Create a branch** for your change:
   ```bash
   git checkout -b feat/day-01-improve-docs
   ```
3. **Make your changes** with clear, focused commits.
4. **Test** that the affected project still runs (see that day's `README.md`).
5. **Open a Pull Request** using the PR template.

## 🌿 Branch Naming

| Type | Prefix | Example |
|------|--------|---------|
| Feature | `feat/` | `feat/day-05-add-ranking` |
| Fix | `fix/` | `fix/day-02-scheduler-bug` |
| Docs | `docs/` | `docs/day-01-readme` |
| Chore | `chore/` | `chore/update-ci` |

## ✅ Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(day-01): add language auto-detection
fix(day-14): correct alert threshold logic
docs: update root README roadmap
```

## 🧪 Code Style

- **Python:** follow PEP 8; format with `black` and lint with `ruff`.
- **JS/TS:** format with Prettier; lint with ESLint.
- Keep functions small and documented where behavior is non-obvious.

## 🐛 Reporting Bugs & Requesting Features

Please use the provided [GitHub Issue Templates](./.github/ISSUE_TEMPLATE). Include steps to reproduce, expected vs. actual behavior, and environment details.

## 📜 Code of Conduct

By participating, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md).

---

Thanks again for helping improve this challenge! 🙌
