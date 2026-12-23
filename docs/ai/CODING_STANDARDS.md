# Coding Standards

These standards apply to all files in `src/`. Every contribution (human or AI) must satisfy them.

---

## 1. React 19 & Component Discipline
- Use functional components and standard React hooks (`useState`, `useEffect`, etc.).
- Keep route-level pages in `src/pages/` and reusable UI components in `src/components/`.
- Export every reusable component from `src/components/index.js` so pages import cleanly from `'../components'`.
- Keep components focused and single-responsibility. Extract repeated card/section markup into a shared component when reused in 2+ places.
- Always scroll to top (`window.scrollTo(0, 0)`) on detail/content pages when route params change.

## 2. Anti-Fallback & Clean Control Flow
- **No lazy optional gates or silent fallbacks** (`?.`, `??`, `|| "default"`) that hide missing required data fields defined in `docs/ai/DATA_SCHEMA.md`. Only guard fields explicitly marked as optional (e.g., `tour.badge`).
- **No nested ternaries** (`a ? b : c ? d : e`). Extract a small helper function or `if/else` block instead.
- **No empty `catch {}` blocks** and no swallowed exceptions returning fake data.
- **No synthetic data fabrication** in production UI (never invent missing fields on the fly).

## 3. Naming Conventions
- **Components & Pages:** `PascalCase` filenames and symbols (e.g., `TourPackageCard.jsx`, `TourDetails.jsx`).
- **Utilities, Hooks, Services:** `camelCase` (`useScrollTop.js`, `data.js`).
- **Concise Function & Helper Names:** Keep function and handler names short and readable (2–4 words, e.g., `filterTours`, `handleScroll`, `buildWhatsAppUrl`). Avoid sentence-length names.

## 4. External Links & Security
- Every external `target="_blank"` link MUST include `rel="noopener noreferrer"`.
- Always encode dynamic query parameters (e.g., `encodeURIComponent(...)` for WhatsApp prefilled messages).
- Never use `dangerouslySetInnerHTML` with unvalidated input.
- Never commit secrets, `.env` credentials, or private API keys.

## 5. Linting (`oxlint`)
- Configuration lives in `.oxlintrc.json` (`react`, `oxc` plugins, `react/rules-of-hooks: error`).
- Do not add lint-disable comments without a clear justification.
- Always pass `npm run lint` and `npm run build` via `./scripts/verify.sh`.
