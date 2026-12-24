# Product Roadmap

## Completed Foundations
- [x] Responsive SPA shell (`Header`, `Footer`, `FloatingWhatsApp`)
- [x] Home page with Hero, About, Featured Destinations, Why Choose Us, Tour Filter Grid, Reviews, and Vlog Highlights
- [x] Tour Details page (`/tour/:id`) with day-by-day itinerary, photo gallery, and prefilled WhatsApp booking CTA
- [x] Top 10 Destinations showcase (`/destinations`)
- [x] About Us (`/about`) and Contact Us (`/contact`) pages
- [x] AI development workflow, documentation system, and verification gate
- [x] GitHub Actions CI pipeline (`.github/workflows/ci.yml`) for PR and `main` branch lint + build checks

---

## Known Issues to Fix Next
- [x] Replace placeholder WhatsApp number (`1234567890`) across `Header`, `FloatingWhatsApp`, `Home`, `TourDetails`, and `Destinations` with a single centralized config constant in `src/utils/config.js`.
- [x] Fix Tour #4 (`The Ultimate Explorer`) gallery URLs in `src/utils/data.js` (`thumb.wikimedia.org` -> `upload.wikimedia.org`).
- [x] Add a clean 404 fallback route (`*`) in `src/App.jsx`.

---

## Planned Features
- [x] **Automated Testing:** Add Vitest + React Testing Library for component and routing tests.
- [x] **Inquiry / Custom Trip Form:** Build an interactive custom itinerary request form backed by `src/services/`.
- [x] **SEO & Metadata:** Per-page `<title>`, OpenGraph tags, and structured JSON-LD for tours.
- [x] **Image Optimization:** Lazy-loading images (`loading="lazy"`) and fallback handling for external media.

---

## V2: All-in-One Sri Lanka Travel Guide & Smart Route Planner

### Phase 0 — Documentation & Schema Foundation
- [x] Define V2 product milestones in `docs/product/ROADMAP.md`.
- [x] Define V2 data contracts and editorial/copyright rules in `docs/ai/DATA_SCHEMA.md`.
- [x] Document planned V2 routes, shared components, and modular `src/utils/data/` structure in `docs/ai/ARCHITECTURE.md`.

### Phase 1 — Core Wow Factor (Rich Place Guides & Clickable Tour Drawers)
- [x] Enrich all 12 balanced destinations (`Sigiriya`, `Kandy`, `Ella`, `Yala`, `Mirissa`, `Galle Fort`, `Nuwara Eliya`, `Polonnaruwa`, `Dambulla`, `Arugam Bay`, `Minneriya`, `Trincomalee`) with history/legend, photo galleries, quick facts, local tips, and related tour IDs.
- [x] Upgrade `/destinations` (`Destinations.jsx`) with category filters (`All`, `History & Culture`, `Beaches`, `Hill Country`, `Wildlife`) and links to `/destination/:slug`.
- [x] Build magazine-style `/destination/:slug` (`DestinationGuide.jsx`) with History & Legend, Photo Gallery, Quick Facts, Local Guide Tip, and Tours That Visit This Place.
- [x] Build reusable `PlaceDetailDrawer` and wire clickable place chips + `Included / Not Included` section inside `TourDetails.jsx`.
- [x] Add SEO metadata (`usePageMeta`) and Vitest tests for `/destination/:slug` and `PlaceDetailDrawer`.

### Phase 2 — Smart Planning (Optimal Route Planner & Month/Coast Weather Guide)
- [x] Build `/plan-trip` (`PlanTrip.jsx`): interactive Days (`5 / 7 / 10`), Travel Month (`Jan–Dec`), and Vibe (`Relaxed / Adventure / Luxury / Family`) selector with leg-by-leg drive times, mistake warning box, and prefilled WhatsApp CTA.
- [x] Upgrade `Home.jsx` with Hero Quick Trip Selector (`5 / 7 / 10 Days`, `Help Me Plan`), interactive Smart Route Blueprints ("The Right Way vs. The Wrong Way"), Explore by Experience cards, and interactive Best Time to Visit (Month / Coast Weather Guide).
- [x] Add `"10-day"` tour package (`Grand Sri Lanka Explorer`) and category filter support across `Header`, `Home`, and `data`.

### Phase 3 — Insider Travel & Local Food Hub (International & Local Travelers)
- [x] Build `/travel-guide` (`TravelGuide.jsx`) backed by `src/utils/data/travelGuide.js` & `src/utils/data/localFood.js`: Real Drive-Time Matrix, Kandy–Ella Scenic Train Hack (`Nanu Oya → Ella` + driver luggage transfer), Safari Park Picker (`Yala`, `Udawalawe`, `Minneriya`, `Wilpattu`), Temple Dress & Buddha Photo Etiquette, Poya Day closures & tips, Hill Country packing, Visa/SIM/Helplines (`1912` / `1990`), and interactive Sri Lankan Food & Local Dish Decoder + roadside highway stops.
- [x] Add `TravelGuidePreview` section to `Home.jsx` and wire **Travel Guide** navigation links in `Header.jsx` and `Footer.jsx`.
- [x] Add SEO metadata (`usePageMeta`) and Vitest tests for `/travel-guide` and food category filtering.
