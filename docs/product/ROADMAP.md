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
- [ ] **Automated Testing:** Add Vitest + React Testing Library for component and routing tests.
- [ ] **Inquiry / Custom Trip Form:** Build an interactive custom itinerary request form backed by `src/services/`.
- [ ] **SEO & Metadata:** Per-page `<title>`, OpenGraph tags, and structured JSON-LD for tours.
- [ ] **Image Optimization:** Lazy-loading images (`loading="lazy"`) and fallback handling for external media.
