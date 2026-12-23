# Changelog

All notable changes to **SL Tours Sri Lanka (`Tourisum`)** are recorded here.

---

## [Unreleased]
### Added
- Added GitHub Actions CI workflow (`.github/workflows/ci.yml`) running `npm ci` and `scripts/verify.sh` (`oxlint` + Vite production build) on pushes to `main`, pull requests to `main`, and manual dispatches, with concurrency cancellation and `$GITHUB_STEP_SUMMARY` reporting.
- Established canonical AI development workflow and documentation system:
  - Root `AGENTS.md` and updated `README.md`.
  - `docs/ai/` standards (`CODING_STANDARDS`, `ARCHITECTURE`, `DESIGN_SYSTEM`, `DATA_SCHEMA`, `TESTING_AND_REVIEW`).
  - `docs/product/` tracking (`ROADMAP`, `CHANGELOG`).
  
  - `.agents/rules/tourisum-standards.md` always-on guardrail rule.
  - `.agents/skills/` workflows (`tour-feature`, `tour-content`, `tour-code-review`, `tour-commit`, `tour-pr`, `tour-sync-docs`).
  - Unified verification script `scripts/verify.sh`.
