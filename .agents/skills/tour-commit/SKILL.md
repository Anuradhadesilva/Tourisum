---
name: tour-commit
description: Draft a valid Conventional Commit message (and check for secrets/unintended files) for pending Tourisum changes. Never stages or commits unless explicitly asked.
---

# Tourisum — Commit Message Workflow

---

## 1. Inspect Pending Changes
1. Run `git status --short` and `git branch --show-current`.
2. Inspect `git diff --staged` (or `git diff` if nothing is staged) to understand the exact scope.
3. Check for accidental secrets (`.env`, API keys, tokens) or unintended files (`dist/`, `.DS_Store`) — warn the user immediately if any are present.

## 2. Required Format (Conventional Commits)
```text
^(feat|fix|chore|refactor|docs): .+
```
- Allowed types: `feat`, `fix`, `chore`, `refactor`, `docs`.
- Keep the subject line imperative, specific, and `<= 72` characters.
- Example: `feat: add centralized WhatsApp config and 404 fallback route`
- Optionally include 2–4 concise bullet points in the body if the change spans multiple areas.

## 3. Safety Rule
- **Never** run `git add`, `git commit`, or `git push` unless the user explicitly asks you to commit.
- Never use `--no-verify`.
