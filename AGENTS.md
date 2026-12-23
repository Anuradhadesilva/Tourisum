# SL Tours Sri Lanka (`Tourisum`) — AI Agent Guide

This repository is the frontend web application for **SL Tours Sri Lanka**, built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **React Router 7**, and **Lucide React**.

---

## 1. Canonical Documentation (Read Before Coding)

Always consult the relevant canonical doc before planning, writing, or reviewing code:

| Document | Purpose |
| :--- | :--- |
| [docs/README.md](docs/README.md) | Master documentation index |
| [docs/ai/CODING_STANDARDS.md](docs/ai/CODING_STANDARDS.md) | React 19, JS/JSX, anti-fallback, naming, and lint rules |
| [docs/ai/ARCHITECTURE.md](docs/ai/ARCHITECTURE.md) | Folder boundaries, routing map, and state/data flow |
| [docs/ai/DESIGN_SYSTEM.md](docs/ai/DESIGN_SYSTEM.md) | Brand colors, typography, layout rhythm, and component reuse |
| [docs/ai/DATA_SCHEMA.md](docs/ai/DATA_SCHEMA.md) | Exact data contracts for `src/utils/data.js` |
| [docs/ai/TESTING_AND_REVIEW.md](docs/ai/TESTING_AND_REVIEW.md) | Verification gate (`scripts/verify.sh`) and review checklist |
| [docs/product/ROADMAP.md](docs/product/ROADMAP.md) | Active priorities, known issues, and upcoming features |
| [docs/product/CHANGELOG.md](docs/product/CHANGELOG.md) | Living log of shipped changes |

---

## 2. Available AI Skills (`.agents/skills/`)

Use the matching skill for structured, repeatable workflows:

- **`tour-feature`** — Plan → Implement → Verify → Update Docs for new features or bug fixes.
- **`tour-content`** — Safely add or edit tour packages and destinations in `src/utils/data.js`.
- **`tour-code-review`** — Read-only code audit reporting `Blocker` / `Should fix` / `Nit` findings.
- **`tour-commit`** — Draft a Conventional Commit message and check for accidental secrets.
- **`tour-pr`** — Generate a clean Pull Request summary from the current branch diff.
- **`tour-sync-docs`** — Keep `docs/` and `CHANGELOG.md` synchronized with code changes.

---

## 3. Non-Negotiable Rules

1. **Verify before reporting done:** Run `./scripts/verify.sh` (`npm run lint` + `npm run build`) and report actual output.
2. **Never commit or push** unless the user explicitly asks you to.
3. **Never silently fall back** on missing required data or swallow errors in empty `catch {}` blocks.
4. **Reuse existing components** from `src/components/index.js` and adhere to `docs/ai/DESIGN_SYSTEM.md`.
5. **Keep docs alive:** Update `docs/` when adding routes, components, or changing data schemas.
