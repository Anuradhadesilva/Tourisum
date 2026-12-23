---
name: tour-feature
description: Plan, implement, verify, and document a new feature or bug fix in SL Tours Sri Lanka (Tourisum). Use when building pages, components, interactions, or fixing bugs.
---

# Tourisum — Feature & Bugfix Workflow

Read `AGENTS.md`, `docs/ai/CODING_STANDARDS.md`, `docs/ai/ARCHITECTURE.md`, `docs/ai/DESIGN_SYSTEM.md`, and `docs/ai/TESTING_AND_REVIEW.md` before starting.

---

## 1. Understand & Scope
1. Run `git status --short` to preserve any unrelated local changes.
2. Inspect `docs/product/ROADMAP.md` and existing files in `src/pages/`, `src/components/`, and `src/utils/data.js`.
3. State the exact behavior contract: target route/component, props/data shape, responsive behavior, and edge cases.
4. For multi-file or architectural changes, share a concise plan and wait for confirmation before editing.

## 2. Implement Cleanly
- Follow `docs/ai/DESIGN_SYSTEM.md` (brand palette, typography, rounded pills/cards, `lucide-react` icons).
- Reuse components from `src/components/index.js` instead of duplicating UI.
- Obey `docs/ai/CODING_STANDARDS.md`:
  - No lazy `?.`, `??`, or `|| "default"` hiding missing required fields.
  - No nested ternaries and no empty `catch {}` blocks.
  - Add `rel="noopener noreferrer"` on every `target="_blank"` link and `encodeURIComponent` on dynamic query strings.
- If adding a new reusable component, export it from `src/components/index.js`.
- If adding a new page, wire its `<Route>` in `src/App.jsx` and add `window.scrollTo(0, 0)` on mount if needed.

## 3. Refactor & Self-Review
- Keep functions small, single-responsibility, and concisely named (2–4 words).
- Check changed lines against `docs/ai/TESTING_AND_REVIEW.md`.

## 4. Mandatory Verification Gate
Run the unified verification script from the repository root:
```bash
./scripts/verify.sh
```
For UI changes, verify desktop & mobile layouts and console cleanliness when running `npm run dev`.

## 5. Sync Docs & Report
- Update `docs/ai/ARCHITECTURE.md`, `docs/ai/DATA_SCHEMA.md`, `docs/product/ROADMAP.md`, and `docs/product/CHANGELOG.md` if affected.
- Report exact files changed, exact commands run, and real pass/fail output. Never commit or push unless explicitly asked.
