# Changelog

All notable changes to **SL Tours Sri Lanka (`Tourisum`)** are recorded here.

---

## [Unreleased]
### Changed
- Unified the entire website under a cohesive **Warm Editorial Light (Ceylon Emerald `#0b7a5c` + Warm Gold `#c87d14` / `#f7a01a` + Warm Ivory `#faf8f4` + Deep Forest Charcoal `#0d1412`)** theme, replacing conflicting bronze/icy-blue/red/blue accents, converting `TourDetails` from dark-only to the light editorial system, unifying the `Header` and `Footer` brand mark, and loading `Playfair Display` alongside `Outfit` in `src/index.css`.

### Fixed
- Centralized brand contact details and WhatsApp link generation in `src/utils/config.js` (`SITE_CONFIG`, `buildWhatsAppUrl`), removing all hardcoded `wa.me/1234567890` placeholders and conflicting phone/email entries.
- Fixed Tour #4 (`The Ultimate Explorer`) gallery URLs in `src/utils/data.js` (`thumb.wikimedia.org` -> `upload.wikimedia.org`), replaced the `picsum.photos` placeholder hero in `Destinations`, and replaced the placeholder signature SVG in `AboutUs`.
- Fixed `src/index.css` so `font-serif` headings are no longer overridden by `* { font-family: 'Outfit' }`, and replaced undefined CSS utility classes in `TourDetails` and `Destinations`.
- Resolved both `oxlint` warnings (`set-state-in-effect` in `Home` via `useSearchParams`, and unused `MapPin` import in `ContactUs`) and wired previously dead links in `Footer` and `Home`.
- Updated `index.html` title/description, renamed `package.json` from `temp-app` to `sl-tours-sri-lanka`, and removed unused Vite scaffold files.

### Added
- **V2 Phase 3 (Insider Sri Lanka Travel & Food Guide):**
  - Added `src/utils/data/travelGuide.js` (real drive-time matrix, Kandy–Ella scenic train hack, safari park comparison, temple/Buddha photo etiquette, Poya Day closures & guidance, Hill Country packing, arrival essentials, and Sri Lanka helplines `1912`/`1990`) and `src/utils/data/localFood.js` (10 iconic Sri Lankan dishes with spice levels, vegetarian tags, best regions, local tips, and roadside highway food stops), barrel-exported from `src/utils/data.js`.
  - Created `/travel-guide` (`src/pages/TravelGuide.jsx`) with section jump-links, interactive food category filtering, deep-links to `/destination/:slug` safari guides, and `usePageMeta` SEO + JSON-LD.
  - Added `TravelGuidePreview` (`src/components/TravelGuidePreview.jsx`) to `Home.jsx` and wired **Travel Guide** navigation links in `Header.jsx` and `Footer.jsx`.
  - Added Vitest tests in `src/App.test.jsx` covering `/travel-guide` sections, safari guide links, and interactive food decoder filtering.
  - Added **Wilpattu National Park** (`/destination/wilpattu`) with dedicated imagery and full destination guide data (20 curated guides total).
  - Upgraded `AboutUs.jsx`, `Home.jsx`, and `ContactUs.jsx` with centralized `src/utils/data/memories.js` (`guideProfile`, `tourMemories`), trust stats, Private AC Vehicle showcase, interactive Tour Memory Lightbox, and "Direct With Lal" trust badge (eliminating remaining Wikimedia hero/gallery URLs).
- **V2 Phase 2 (Smart Route Planner & Interactive Month/Coast Weather Guide):**
  - Added `src/utils/data/routes.js` (`routeBlueprints`, `tripVibes`) and `src/utils/data/seasons.js` (12-month `seasonGuide` covering South/West Dec–Apr vs. East Coast May–Sep), plus the 10-day **Grand Sri Lanka Explorer** tour (`category: "10-day"`) in `src/utils/data/tours.js`.
  - Created interactive `/plan-trip` (`PlanTrip.jsx`) where visitors select Days (`5 / 7 / 10`), Travel Month (`Jan–Dec`), and Vibe (`Relaxed / Adventure / Luxury / Family`) to view optimal loops, leg-by-leg drive times, monsoon coast swaps, clickable `PlaceDetailDrawer` stops, mistake warnings, and one-click prefilled WhatsApp handoff.
  - Added reusable `RouteBlueprintTabs`, `SeasonWeatherGuide`, and `ExperienceGrid` components to `Home.jsx`, added the Hero Quick Trip Selector to `HeroSection.jsx`, and wired `Header.jsx`'s **Plan Your Trip** CTA to `/plan-trip` + added `10 Day Grand Tours` to the menu.
  - Added Vitest tests in `src/App.test.jsx` for `/plan-trip` custom route generation, WhatsApp prefill, 10-day tour filtering, and `SeasonWeatherGuide` monsoon switching.
- **V2 Phase 1 (Rich Place Guides & Interactive Tour Drawers):**
  - Split static data into modular `src/utils/data/destinations.js` (12 balanced destinations with history/legend, quick facts, local tips, galleries, and related tours) and `src/utils/data/tours.js` (with `included`, `notIncluded`, and clickable `placeSlugs`), barrel-exported from `src/utils/data.js`.
  - Upgraded `/destinations` (`Destinations.jsx`) to **Discover Sri Lanka** with URL-synced category filters (`All`, `History & Culture`, `Hill Country`, `Beaches`, `Wildlife`) and direct links to `/destination/:slug`.
  - Added magazine-style `/destination/:slug` (`DestinationGuide.jsx`) with Quick Facts bar, Pull-Quote & 3-Chapter Legend, Interactive Must-See Wonders tabs with "Did You Know?" facts, Before You Go cheat sheet, Do/Avoid local expert box, Hour-by-Hour Local Day Plan, Full-Screen Lightbox Gallery, related tours, and `TouristDestination` JSON-LD SEO.
  - Replaced fragile external Wikimedia hotlinks across destinations, tours, `Destinations.jsx`, and `Home.jsx` with 13 locally bundled high-resolution destination images in `src/assets/destinations/` (eliminating HTTP 429 broken images).
  - Added accessible `PlaceDetailDrawer` (`src/components/PlaceDetailDrawer.jsx`) and wired clickable place story chips plus `Included / Not Included` sections into `TourDetails.jsx`.
  - Expanded Vitest suite in `src/App.test.jsx` covering destination filtering, `/destination/:slug` guides/fallbacks, and `PlaceDetailDrawer` open/close flows.
- Extracted shared `WhyChooseUs` component (`src/components/WhyChooseUs.jsx`) to eliminate duplicated feature grid markup between `Home` and `AboutUs`.
- Added Vitest + React Testing Library test suite (`src/services/inquiryService.test.js`, `src/App.test.jsx`) wired into `npm test` and `scripts/verify.sh`.
- Added per-page SEO metadata and JSON-LD structured data via `src/hooks/usePageMeta.js` and OpenGraph tags in `index.html`.
- Added lazy-loading `SafeImage` component with error fallback UI, keyboard-accessible desktop tours menu in `Header`, and SPA routing rewrites (`vercel.json`, `public/_redirects`).
- Added interactive custom trip inquiry flow backed by `src/services/inquiryService.js` (`validateInquiry`, `formatInquiryMessage`, `submitInquiry`) with inline validation, optional `VITE_INQUIRY_ENDPOINT` POST support, prefilled WhatsApp/Email handoff, and `?tour=` preselection linked from `TourDetails`.
- Added `NotFound` (`*`) fallback route in `src/App.jsx` and shared `ScrollToTop` component in `src/components/ScrollToTop.jsx`.
- Added GitHub Actions CI workflow (`.github/workflows/ci.yml`) running `npm ci` and `scripts/verify.sh` (`oxlint` + Vite production build) on pushes to `main`, pull requests to `main`, and manual dispatches, with concurrency cancellation and `$GITHUB_STEP_SUMMARY` reporting.
- Established canonical AI development workflow and documentation system:
  - Root `AGENTS.md` and updated `README.md`.
  - `docs/ai/` standards (`CODING_STANDARDS`, `ARCHITECTURE`, `DESIGN_SYSTEM`, `DATA_SCHEMA`, `TESTING_AND_REVIEW`).
  - `docs/product/` tracking (`ROADMAP`, `CHANGELOG`).
  
  - `.agents/rules/tourisum-standards.md` always-on guardrail rule.
  - `.agents/skills/` workflows (`tour-feature`, `tour-content`, `tour-code-review`, `tour-commit`, `tour-pr`, `tour-sync-docs`).
  - Unified verification script `scripts/verify.sh`.
