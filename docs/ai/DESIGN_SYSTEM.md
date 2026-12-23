# Design System

Maintain visual consistency across every page and component of **SL Tours Sri Lanka**.

---

## 1. Brand Color Palette

| Token / Usage | Hex | Tailwind Usage Example |
| :--- | :--- | :--- |
| **Dark Canvas / Shell** | `#0a0a0c` | `bg-[#0a0a0c]` (App shell, scrolled Header, TourDetails hero fade) |
| **Primary Accent (Gold)** | `#f7a01a` | `text-[#f7a01a]` (Eyebrow labels, brand highlight, section headings on dark) |
| **Emerald Teal** | `#0b8c6a` | `bg-[#0b8c6a] hover:bg-[#097356]` (Primary WhatsApp CTA, itinerary badges, borders) |
| **Earthy Bronze CTA** | `#8b7355` | `bg-[#8b7355] hover:bg-[#7a654b]` (Header CTA, active filter pill, Destinations CTA) |
| **Soft Card Surface** | `#f2f8fa` | `bg-[#f2f8fa]` (`TourPackageCard`, CTA banners) |
| **WhatsApp Green** | `#25D366` | `bg-[#25D366] hover:bg-[#128C7E]` (`FloatingWhatsApp`, TourDetails Book button) |
| **Light Canvas & Ink** | `#ffffff` / `#111111` | Light content sections (`Home`, `Destinations`) |

---

## 2. Typography
- **Base Font:** `Outfit` loaded via Google Fonts in `src/index.css`.
- **Headings:** Use `font-serif font-bold` for major editorial section titles (`text-4xl lg:text-5xl`).
- **Eyebrow Labels:** Uppercase, wide tracking, `text-sm font-semibold tracking-wider uppercase text-[#f7a01a]` (or `#0b8c6a`).
- **Body Text:** `text-gray-600` on light surfaces, `text-gray-300` / `text-gray-400` on dark surfaces, `leading-relaxed`.

---

## 3. Layout & Motion Patterns
- **Containers:** `container mx-auto px-6 lg:px-12 max-w-7xl` (or `max-w-5xl` for reading-focused views like `TourDetails` and `Destinations`).
- **Section Rhythm:** Generous vertical padding (`py-24`) with rounded cards (`rounded-2xl` / `rounded-3xl`).
- **Pill Buttons:** `rounded-full` with smooth `transition-colors` / `transition-all duration-300`.
- **Image Hover:** Subtle zoom (`group-hover:scale-105 transition-transform duration-700`) inside `overflow-hidden` containers.
- **Icons:** Always use `lucide-react` (never mix random inline SVG icon sets when a Lucide icon exists).
