# Design System

Maintain visual consistency across every page and component of **SL Tours Sri Lanka** using the **Warm Editorial Light (Ceylon Emerald + Warm Gold)** theme.

---

## 1. Brand Color Palette

| Token / Usage | Hex | Tailwind Usage Example |
| :--- | :--- | :--- |
| **Warm Ivory Canvas** | `#faf8f4` | `bg-[#faf8f4]` (App shell, alternating light sections, `TourDetails`, CTA banners) |
| **Pure White Surface** | `#ffffff` | `bg-white` (Alternating sections, cards on ivory backgrounds) |
| **Warm Hairline Border** | `#e7e2d8` | `border-[#e7e2d8]` (Card borders, section dividers, form inputs) |
| **Deep Forest Charcoal** | `#0d1412` | `bg-[#0d1412]` (Scrolled Header, Hero overlays, Footer, `NotFound`) |
| **Primary Brand (Ceylon Emerald)** | `#0b7a5c` | `bg-[#0b7a5c] hover:bg-[#086149]` (All primary CTAs, active filter pills, itinerary badges, links, focus rings) |
| **Accent Gold (Light Surfaces)** | `#c87d14` | `text-[#c87d14]` (Eyebrow labels, star ratings, tour badges on light surfaces) |
| **Accent Gold (Dark Surfaces)** | `#f7a01a` | `text-[#f7a01a]` (Brand highlight, hero & footer accents on dark surfaces) |
| **WhatsApp Green** | `#25D366` | `bg-[#25D366] hover:bg-[#1ea853]` (Reserved strictly for WhatsApp buttons) |
| **Editorial Ink** | `#16201c` / `#4b5853` | Primary headings (`#16201c`) and body copy (`#4b5853`) on light surfaces |

---

## 2. Typography
- **Base Font (Sans):** `Outfit` loaded via Google Fonts in `src/index.css` (`--font-sans`).
- **Editorial Headings (Serif):** `Lora` loaded via Google Fonts in `src/index.css` (`--font-serif`, applied via `font-serif font-bold` with `lining-nums` for full-height crisp numerals).
- **Eyebrow Labels:** Uppercase, wide tracking, `text-sm font-semibold tracking-widest uppercase text-[#c87d14]` on light surfaces (`text-[#f7a01a]` on dark heroes).
- **Body Text:** `text-[#4b5853]` on light surfaces, `text-stone-300` / `text-stone-400` on dark surfaces, `leading-relaxed`.

---

## 3. Layout & Motion Patterns
- **Section Rhythm:** Alternate `bg-white` and `bg-[#faf8f4]` sections (`py-24`) framed by full-bleed dark photo heroes and the `#0d1412` footer so adjacent sections never bleed into each other.
- **Containers:** `container mx-auto px-6 lg:px-12 max-w-7xl` (or `max-w-5xl` for reading-focused views like `TourDetails` and `Destinations`).
- **Brand Mark:** Use the unified `SL Tours — Sri Lanka` wordmark (`SL` in serif, `Tours` in `#f7a01a` italic) across both `Header` and `Footer`.
- **Pill Buttons:** `rounded-full` with smooth `transition-colors` / `transition-all duration-300`.
- **Image Hover:** Subtle zoom (`group-hover:scale-105 transition-transform duration-700`) inside `overflow-hidden` containers.
- **Icons:** Always use `lucide-react` (never mix random inline SVG icon sets when a Lucide icon exists).
