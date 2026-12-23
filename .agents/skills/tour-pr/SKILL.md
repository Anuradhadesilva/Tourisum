---
name: tour-pr
description: Generate a clear, structured Pull Request title and description from the current branch diff in Tourisum, including verification results and UI/doc checklists.
---

# Tourisum — Pull Request Description Workflow

---

## 1. Gather Branch Context
1. Run `git branch --show-current`, `git status --short`, and `git log --oneline -n 10`.
2. Inspect the diff against `main` (or the user-specified base branch): `git diff main...HEAD --stat`.
3. Confirm whether `./scripts/verify.sh` was run and note the real output.

## 2. Draft PR Description
Output a ready-to-paste Markdown PR description with:
- **Title:** Conventional Commit format (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
- **Summary:** 2–4 concise bullets explaining *what* changed and *why*.
- **Changes by Area:** Pages, Components, Data/Services, Docs.
- **Verification:** Exact commands run (`./scripts/verify.sh`) and pass/fail status.
- **Checklist:**
  - [ ] `./scripts/verify.sh` passes (`oxlint` + `vite build`)
  - [ ] Responsive layout checked (desktop + mobile)
  - [ ] `docs/` updated if routes, components, or data schemas changed

## 3. Safety Rule
- Do **not** push branches or open a PR via `gh` unless explicitly requested by the user.
