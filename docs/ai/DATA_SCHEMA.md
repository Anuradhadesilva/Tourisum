# Data Schema (`src/utils/data.js`)

All tour packages, destination guides, route blueprints, season weather data, stays/dining picks, and travel essentials are exported from `src/utils/data.js` (and may be organized into modular files under `src/utils/data/` re-exported by `src/utils/data.js`). Every entry MUST conform to the contracts below so pages and components render reliably without defensive fallbacks.

---

## 1. `tourData` (Array of Tour Packages)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Yes | Unique positive integer used in `/tour/:id` |
| `title` | `string` | Yes | Concise tour title (e.g., `"Hill Country Heritage"`) |
| `duration` | `string` | Yes | Human-readable duration (e.g., `"5 Days"`) |
| `category` | `string` | Yes | One of: `"1-day"`, `"3-day"`, `"5-day"`, `"7-day"`, `"10-day"` *(10-day added in Phase 2)* |
| `route` | `string` | Yes | Hyphen-separated itinerary route (e.g., `"Kandy - Nuwara Eliya - Ella"`) |
| `image` | `string` | Yes | Valid HTTPS image URL (or imported asset) for hero & card thumbnail |
| `features` | `Array<{ icon: string, text: string }>` | Yes | Key highlights (e.g., `{ icon: "car", text: "Luxury Van" }`) |
| `overview` | `string` | Yes | 1–3 sentence summary shown on cards and details page |
| `itinerary` | `Array<{ day: number, title: string, description: string, placeSlugs?: string[] }>` | Yes | Ordered day-by-day plan (`day` starts at `1`). `placeSlugs` *(Phase 1)* links clickable places to `top10Destinations[].slug` |
| `photos` | `string[]` | Yes | Gallery image URLs shown in `TourDetails` (minimum 1) |
| `included` | `string[]` | **Optional** *(Phase 1)* | Bullet list of what is included in the tour |
| `notIncluded` | `string[]` | **Optional** *(Phase 1)* | Bullet list of what is not included in the tour |
| `badge` | `string` | **Optional** | Highlight pill shown top-left on `TourPackageCard` (e.g., `"Popular"`) |

---

## 2. `top10Destinations` (Array of Destinations & Place Guides)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Yes | Unique sequential rank (`1`–`10`) |
| `name` | `string` | Yes | Destination title (e.g., `"Sigiriya Rock Fortress"`) |
| `subtitle` | `string` | Yes | Short tagline shown above heading |
| `description` | `string` | Yes | 2–4 sentence editorial description |
| `image` | `string` | Yes | Valid HTTPS landscape image URL |
| `slug` | `string` | **Phase 1** | URL-safe lowercase slug for `/destination/:slug` (e.g., `"sigiriya"`, `"kandy"`, `"ella"`) |
| `category` | `string` | **Phase 1** | One of: `"history-culture"`, `"beaches"`, `"hill-country"`, `"wildlife"` |
| `region` | `string` | **Phase 1** | Region/town key (e.g., `"Sigiriya"`, `"Kandy"`, `"Ella"`, `"Yala"`, `"Mirissa"`, `"Galle"`) |
| `history` | `string` | **Phase 1** | Engaging historical summary & local legend written for foreign visitors |
| `pullQuote` | `string` | **Phase 1** | Editorial pull-quote highlighting the majesty of the destination |
| `storyChapters` | `Array<{ era: string, title: string, body: string }>` | **Phase 1** | 3-chapter narrative history timeline |
| `wonders` | `Array<{ title: string, subtitle: string, detail: string, didYouKnow: string, image?: string }>` | **Phase 1** | Interactive Must-See Wonders cards with educational "Did You Know?" facts and optional dedicated photo |
| `beforeYouGo` | `{ difficulty: string, dressAndPack: string, driveTimes: string, bestSeason: string }` | **Phase 1** | Practical tourist cheat sheet (no hardcoded ticket prices) |
| `doList` | `string[]` | **Phase 1** | Local insider recommendations |
| `avoidList` | `string[]` | **Phase 1** | Common tourist mistakes to avoid |
| `dayPlan` | `Array<{ time: string, title: string, note: string }>` | **Phase 1** | Hour-by-hour "How a Local Plans Your Day Here" mini-timeline |
| `gallery` | `Array<{ url: string, caption: string }>` | **Phase 1** | Curated gallery photos with captions (bundled local assets in `src/assets/destinations/`) |
| `quickFacts` | `{ unesco: boolean, bestTimeOfDay: string, durationNeeded: string, elevationOrType: string }` | **Phase 1** | Structured quick-reference facts for the guide header & drawer |
| `relatedTourIds` | `number[]` | **Phase 1** | Existing `tourData[].id` values that visit this destination |
| `nearbyStayIds` | `string[]` | **Optional** *(Phase 3)* | Linked `staysAndDining[].id` stays near this destination |
| `nearbyDiningIds` | `string[]` | **Optional** *(Phase 3)* | Linked `staysAndDining[].id` restaurants near this destination |

---

## 3. `routeBlueprints` (Phase 2 — Smart Route Planner)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Duration key: `"5-day"`, `"7-day"`, `"10-day"` |
| `days` | `number` | Yes | `5`, `7`, or `10` |
| `title` | `string` | Yes | Blueprint headline (e.g., `"The Classic Island Loop"`) |
| `summary` | `string` | Yes | Concise overview of why this loop works |
| `stops` | `Array<{ place: string, placeSlug: string \| null, driveTimeFromPrev: string, highlight: string, onTheWayStops: string[] }>` | Yes | Ordered route stops with realistic driving durations (e.g., `"3.5 hrs"`) and zero-detour en-route gems (e.g., Kitulgala, Moonstone Mines) |
| `mistakeWarning` | `{ wrongRoute: string, explanation: string }` | Yes | "Avoid This Common Mistake" callout explaining backtracking pitfalls |
| `vibeNotes` | `Record<"relaxed" \| "adventure" \| "culture" \| "family", string>` | Yes | Tailored tip per traveler vibe |
| `recommendedTourId` | `number` | Yes | Matching `tourData[].id` |

---

## 4. `seasonGuide` (Phase 2 — Interactive Month / Coast Weather Guide)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `monthIndex` | `number` | Yes | `1` (Jan) through `12` (Dec) |
| `month` | `string` | Yes | Full month name (e.g., `"January"`, `"July"`) |
| `shortMonth` | `string` | Yes | 3-letter abbreviation (e.g., `"Jan"`, `"Jul"`) |
| `bestCoast` | `string` | Yes | `"South & West Coast"`, `"East Coast"`, or `"Island-Wide Transition"` |
| `monsoonSummary` | `string` | Yes | Plain-English weather explanation for tourists |
| `topBeaches` | `string[]` | Yes | Recommended beach towns for that month |
| `topRegions` | `string[]` | Yes | Recommended inland/hill/wildlife regions |
| `avoidNote` | `string` | Yes | Short practical warning on wetter regions |

---

## 5. `staysAndDining` (Phase 3 — Curated Stays & Restaurants)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique slug ID (e.g., `"nine-skies-ella"`) |
| `name` | `string` | Yes | Property or restaurant name |
| `kind` | `string` | Yes | `"stay"` or `"dining"` |
| `subType` | `string` | Yes | e.g., `"Boutique Hotel"`, `"Eco-Lodge"`, `"Beach Villa"`, `"Local Restaurant"`, `"Cafe"` |
| `region` | `string` | Yes | One of: `"Sigiriya"`, `"Kandy"`, `"Ella"`, `"Yala"`, `"Galle & Mirissa"`, `"Colombo"` |
| `priceTier` | `string` | Yes | One of: `"$"`, `"$$"`, `"$$$"` |
| `whyLocalsRecommend` | `string` | Yes | Original editorial recommendation written by local guides |
| `image` | `string` | Yes | Valid HTTPS royalty-free, CC-licensed, original, or partner-approved image URL |
| `listingType` | `string` | Yes | `"editorial"` (independent recommendation) or `"partner"` (explicit partner agreement) |
| `highlightDishOrFeature` | `string` | Yes | One standout detail (e.g., `"Tea-estate infinity pool"`, `"Black pepper lagoon crab"`) |

---

## 6. `travelEssentials` (Phase 3 — Travel Essentials Guide)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique key (e.g., `"visa-eta"`, `"sim-cards"`, `"kandy-ella-train"`) |
| `title` | `string` | Yes | Card heading |
| `icon` | `string` | Yes | `lucide-react` icon identifier |
| `summary` | `string` | Yes | 1–2 sentence quick answer |
| `tips` | `string[]` | Yes | 3–5 scannable practical bullet points |

---

## 7. Data Hygiene & Editorial Copyright Rules
- Verify Wikimedia URLs use `https://upload.wikimedia.org/...` (never `thumb.wikimedia.org`).
- Keep `id` and `slug` values unique and never reuse deleted IDs once links are shared externally.
- If a new tour `category` slug is added, update `Header.jsx` dropdown links, `Home.jsx` filter tabs, and `src/utils/data.js`.
- **Editorial & Copyright Safety (`staysAndDining`):** Never copy hotel/restaurant photos or marketing copy from property websites, Booking.com, Instagram, or Google Maps without explicit written permission. Use original photography, royalty-free/CC-licensed regional atmosphere imagery, or partner-approved press kits, and display the editorial disclaimer on `/stays-and-food`.
