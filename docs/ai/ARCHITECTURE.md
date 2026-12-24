# Architecture

## 1. High-Level Overview
`Tourisum` is a client-side Single Page Application (SPA) powered by **React 19**, **Vite 8**, and **React Router 7**. Content is currently driven by static structured modules in `src/utils/data.js`, with direct booking inquiries routed through WhatsApp.

---

## 2. Directory Boundaries

| Path | Responsibility |
| :--- | :--- |
| `src/App.jsx` | Global shell (`ScrollToTop`, `Header`, `Routes`, `FloatingWhatsApp`, `Footer`). |
| `src/pages/` | Route-level views (`Home`, `TourDetails`, `Destinations`, `AboutUs`, `ContactUs`, `NotFound`). |
| `src/components/` | Reusable UI building blocks, barrel-exported via `src/components/index.js`. |
| `src/utils/config.js` | Centralized brand contact info (`SITE_CONFIG`) and `buildWhatsAppUrl` helper. |
| `src/utils/data.js` | Canonical static data (`tourData`, `top10Destinations`). |
| `src/hooks/` | Custom React hooks (`usePageMeta.js` for per-page `<title>`, `<meta>`, and JSON-LD). |
| `src/services/` | External API clients, booking/email services (`inquiryService.js`), and config wrappers. |
| `src/assets/` | Bundled static media (e.g., `hero.png`, local images). |
| `public/` | Unprocessed static assets (`favicon.svg`, `icons.svg`). |

---

## 3. Routing Map (`src/App.jsx`)

| Route | Component | Notes |
| :--- | :--- | :--- |
| `/` | `Home` | Supports query filter `/?category=1-day\|3-day\|5-day\|7-day#tours` |
| `/tour/:id` | `TourDetails` | Looks up tour by numeric `id` in `tourData`; renders fallback if not found |
| `/destinations` | `Destinations` | Discover Sri Lanka showcase with `?category=` filtering (`History & Culture`, `Hill Country`, `Beaches`, `Wildlife`) |
| `/destination/:slug` | `DestinationGuide` | Magazine-style place guide with History & Legend, Quick Facts, Photo Gallery, and related tours |
| `/plan-trip` | `PlanTrip` | Interactive Smart Route Planner (Days + Travel Month + Vibe) with drive times, monsoon match & prefilled WhatsApp handoff |
| `/about` | `AboutUs` | Brand story and guide profile |
| `/contact` | `ContactUs` | Contact details and interactive custom trip inquiry form (supports `?tour=<title>` preselection) |
| `*` | `NotFound` | Styled 404 fallback page for unmatched routes |

---

## 4. Shared Components Inventory (`src/components/index.js`)

| Component | Props | Role |
| :--- | :--- | :--- |
| `Header` | none | Fixed glassmorphic navbar with scroll state, desktop tour dropdown, WhatsApp CTA, mobile drawer |
| `HeroSection` | none | Full-bleed hero banner on `Home` |
| `TourPackageCard` | `{ tour }` | Clickable tour card linking to `/tour/${tour.id}` with duration badge, optional `badge`, overview |
| `VlogHighlights` | none | Video/vlog showcase section on `Home` |
| `FloatingWhatsApp` | none | Fixed bottom-right WhatsApp chat button |
| `Footer` | none | Global site footer |
| `ScrollToTop` | none | Resets scroll position on route transitions without a URL hash |
| `SafeImage` | `{ src, alt, className, loading }` | Lazy-loading image with graceful fallback UI on load error |
| `WhyChooseUs` | `{ eyebrow, title, variant }` | Shared 6-card trust/value proposition grid used on `Home` and `AboutUs` |
| `PlaceDetailDrawer` | `{ destination, onClose }` | Accessible slide-over place story, quick facts & gallery drawer used on `TourDetails` and `PlanTrip` |
| `RouteBlueprintTabs` | none | Interactive 5 / 7 / 10-day optimal loop with drive times & mistake callout on `Home` |
| `SeasonWeatherGuide` | none | Interactive 12-month monsoon & coast selector (South/West vs. East Coast) on `Home` |
| `ExperienceGrid` | none | Visual experience category cards linking to filtered destinations, planner & tours on `Home` |

---

## 5. Data & State Flow
- **Global UI State:** Minimal — local component `useState` for header scroll/mobile menu, interactive drawers/tabs, and `Home` category filter.
- **URL State:** Tour category filtering uses `?category=<slug>#tours` synced via `useSearchParams()`.
- **Future Growth:** When adding backend/CMS APIs or inquiry forms, place all network logic inside `src/services/` rather than directly inside pages or components.

---

## 6. Planned V2 Expansion (Phases 1–3)

As V2 features are built, keep `src/utils/data.js` as a clean barrel file re-exporting domain modules under `src/utils/data/` (`tours.js`, `destinations.js`, `routes.js`, `seasons.js`, `staysAndDining.js`, `travelEssentials.js`) so no single file becomes a monolith.

### Planned Routes
| Route | Page Component | Target Phase |
| :--- | :--- | :--- |
| `/destination/:slug` | `DestinationGuide` | Phase 1 |
| `/plan-trip` | `PlanTrip` | Phase 2 |
| `/stays-and-food` | `StaysAndFood` | Phase 3 |
| `/travel-guide` | `TravelGuide` | Phase 3 |

### Planned Reusable Components (`src/components/index.js`)
| Component | Role | Target Phase |
| :--- | :--- | :--- |
| `PlaceDetailDrawer` | Slide-over history, quick facts & photo drawer opened from `TourDetails` itinerary stops | Phase 1 |
| `RouteBlueprintTabs` | Interactive 5 / 7 / 10-day optimal loop with drive times & "Avoid This Mistake" callout | Phase 2 |
| `SeasonWeatherGuide` | Interactive 12-month monsoon & coast selector (South/West vs. East Coast) | Phase 2 |
| `ExperienceGrid` | Visual category cards linking to destinations, planner, and stays/food | Phase 2 |
| `StaysPreview` | Homepage showcase of handpicked local stays & dining linking to `/stays-and-food` | Phase 3 |
