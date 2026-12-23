# Testing & Review Standards

## 1. Mandatory Verification Gate
Before reporting any code change as complete, run the unified verification script from the repository root:

```bash
./scripts/verify.sh
```

This runs:
1. `npm run lint` (`oxlint`)
2. `npm test` (`vitest run` + React Testing Library)
3. `npm run build` (`vite build`)

Report the exact commands run and their real pass/fail output.

### Automated CI (GitHub Actions)
`.github/workflows/ci.yml` automatically runs `npm ci` and `bash ./scripts/verify.sh` on:
- Every pull request targeting `main`
- Every push to `main`
- Manual runs via `workflow_dispatch`

Each run records full step logs in GitHub Actions and publishes a Markdown job summary (`$GITHUB_STEP_SUMMARY`) with verification status and `dist/` build size.

---

## 2. Visual & Interactive Verification
For UI or routing changes, verify in a browser (`npm run dev`):
- Desktop & mobile responsive layouts (including mobile drawer in `Header`).
- Tour category filters (`/?category=1-day#tours`, etc.) and `/tour/:id` detail navigation.
- All images load cleanly (no broken URLs or console errors).

---

## 3. Code Review Checklist
When reviewing a diff (`tour-code-review`), audit changed lines for:
1. **Correctness & Schema:** Do all `data.js` entries satisfy `docs/ai/DATA_SCHEMA.md`? Are routes valid?
2. **Anti-Fallback & Control Flow:** Any lazy `?.`/`??` hiding required fields, nested ternaries, or empty `catch {}`?
3. **Design System Consistency:** Are brand colors, fonts, and `lucide-react` icons used consistently?
4. **Security & Link Hygiene:** Do all external `target="_blank"` links have `rel="noopener noreferrer"`? Are dynamic URLs encoded?
5. **Doc Sync:** Were `docs/` and `CHANGELOG.md` updated for architectural or schema changes?

---

## 4. Git Safety Rules
- Never run `git add`, `git commit`, or `git push` unless explicitly requested by the user.
- Never use `--no-verify`.
- Use Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`).
