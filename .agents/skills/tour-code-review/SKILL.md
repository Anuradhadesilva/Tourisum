---
name: tour-code-review
description: Review pending code changes in SL Tours Sri Lanka (Tourisum) against docs/ai/CODING_STANDARDS.md, ARCHITECTURE.md, DESIGN_SYSTEM.md, DATA_SCHEMA.md, and TESTING_AND_REVIEW.md. Reports findings by severity (Blocker / Should fix / Nit) without editing code unless asked.
---

# Tourisum — Code Review Procedure

Read `docs/ai/CODING_STANDARDS.md`, `docs/ai/ARCHITECTURE.md`, `docs/ai/DESIGN_SYSTEM.md`, `docs/ai/DATA_SCHEMA.md`, and `docs/ai/TESTING_AND_REVIEW.md` before reviewing.

---

## 1. Determine Review Scope
- Default target: `git diff` (staged + unstaged) plus untracked source files, or branch diff against base branch if requested.
- State the exact diff base and files reviewed.
- Skip `package-lock.json`, `dist/`, and `.DS_Store`.

## 2. Audit Changed Lines
Check changed lines and directly impacted behavior against every rule group:

1. **Anti-Fallback & Control Flow (`CODING_STANDARDS.md`):**
   - Lazy `?.`, `??`, or `|| "default"` hiding missing required fields.
   - Nested ternaries (`a ? b : c ? d : e`) or empty `catch {}` blocks.
   - Synthetic data fabrication or overly verbose function names.
2. **React & Architecture (`ARCHITECTURE.md`):**
   - Components missing from `src/components/index.js` barrel export.
   - Broken routes, missing `key` props, or hooks violating `react/rules-of-hooks`.
   - Network/API logic placed directly inside UI components instead of `src/services/`.
3. **Design System & Accessibility (`DESIGN_SYSTEM.md`):**
   - Off-brand colors/fonts when brand tokens exist.
   - Missing `alt` attributes on images or `aria-label` on icon-only buttons.
4. **Data & Link Security (`DATA_SCHEMA.md`, `CODING_STANDARDS.md`):**
   - Missing required fields or invalid image hosts in `src/utils/data.js`.
   - External `target="_blank"` links missing `rel="noopener noreferrer"`.
   - Unencoded dynamic query strings or unsafe `dangerouslySetInnerHTML`.
5. **Documentation Sync:**
   - Missing updates to `docs/` when routes, components, or data schemas changed.

## 3. Verify Every Finding
- Re-read the exact lines in the file and drop any finding not backed by concrete code.
- Do **not** edit files unless the user explicitly asks you to apply fixes.

## 4. Report Format
Group findings by severity (**Blocker**, **Should fix**, **Nit**). Every item must include:
- `file:line`
- The exact rule violated
- Concrete fix recommendation

If no issues are found, state that the diff passed all checks and note whether `./scripts/verify.sh` was run.
