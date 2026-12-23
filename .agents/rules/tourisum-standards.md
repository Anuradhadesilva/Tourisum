---
trigger: always_on
description: Enforce SL Tours Sri Lanka (Tourisum) coding, architecture, design system, data schema, and verification standards.
---

# SL Tours Sri Lanka (`Tourisum`) — Always-On Standards

Before writing, editing, or reviewing code in `src/`, follow these canonical documents:

1. **Coding Standards:** `docs/ai/CODING_STANDARDS.md`
   - No lazy optional gates / silent fallbacks (`?.`, `??`, `|| "default"`) hiding missing required fields.
   - No nested ternaries (`a ? b : c ? d : e`), no empty `catch {}`, no synthetic data fabrication.
   - Keep function and handler names concise (2–4 words). Every `target="_blank"` link requires `rel="noopener noreferrer"`.
2. **Architecture & Reuse:** `docs/ai/ARCHITECTURE.md` and `docs/ai/DESIGN_SYSTEM.md`
   - Keep pages in `src/pages/`, reusable UI in `src/components/` (barrel-exported via `src/components/index.js`), data in `src/utils/data.js`, and future API logic in `src/services/`.
   - Use brand tokens (`#faf8f4`, `#ffffff`, `#e7e2d8`, `#0d1412`, `#0b7a5c`, `#c87d14`, `#f7a01a`, `#25D366`), `Playfair Display` (`font-serif`) + `Outfit` (`font-sans`), and `lucide-react` icons.
3. **Data Contracts:** `docs/ai/DATA_SCHEMA.md`
   - Every `tourData` and `top10Destinations` entry must satisfy all required fields and valid HTTPS image URLs.
4. **Verification & Git Safety:** `docs/ai/TESTING_AND_REVIEW.md` and `AGENTS.md`
   - Run `./scripts/verify.sh` (`npm run lint` + `npm run build`) before reporting completion.
   - Update `docs/` when routes, components, or schemas change. Never stage, commit, or push unless explicitly requested.
