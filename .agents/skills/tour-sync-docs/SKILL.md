---
name: tour-sync-docs
description: Synchronize docs/ai/ and docs/product/ documentation with the current codebase after features, refactors, or schema changes.
---

# Tourisum — Documentation Sync Workflow

---

## 1. Detect Drift
1. Inspect recent changes via `git status --short` and `git diff --stat`.
2. Compare actual files in `src/App.jsx`, `src/pages/`, `src/components/index.js`, `src/utils/data.js`, and `package.json` against:
   - `docs/ai/ARCHITECTURE.md` (routes, folders, component inventory)
   - `docs/ai/DATA_SCHEMA.md` (data fields and categories)
   - `docs/ai/DESIGN_SYSTEM.md` (new brand colors, fonts, or UI tokens)
   - `docs/product/ROADMAP.md` (mark completed items `[x]`, add newly discovered tech debt)
   - `docs/product/CHANGELOG.md` (log user-facing and engineering changes under `[Unreleased]`)
   - `README.md` (if scripts or tech stack changed)

## 2. Update Only What Drifted
- Make surgical edits so every doc stays accurate, concise, and free of stale references.
- Verify all relative Markdown links inside `AGENTS.md`, `README.md`, and `docs/README.md` resolve to real files.

## 3. Report
- List each doc updated and summarize what was synchronized.
