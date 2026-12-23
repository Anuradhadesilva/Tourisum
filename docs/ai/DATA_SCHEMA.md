# Data Schema (`src/utils/data.js`)

All tour packages and destination entries live in `src/utils/data.js`. Every entry MUST conform to the contracts below so `Home`, `TourPackageCard`, `TourDetails`, and `Destinations` render reliably without defensive fallbacks.

---

## 1. `tourData` (Array of Tour Packages)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Yes | Unique positive integer used in `/tour/:id` |
| `title` | `string` | Yes | Concise tour title (e.g., `"Hill Country Heritage"`) |
| `duration` | `string` | Yes | Human-readable duration (e.g., `"5 Days"`) |
| `category` | `string` | Yes | Must be one of: `"1-day"`, `"3-day"`, `"5-day"`, `"7-day"` |
| `route` | `string` | Yes | Hyphen-separated itinerary route (e.g., `"Kandy - Nuwara Eliya - Ella"`) |
| `image` | `string` | Yes | Valid HTTPS image URL (or imported asset) for hero & card thumbnail |
| `features` | `Array<{ icon: string, text: string }>` | Yes | Key highlights (e.g., `{ icon: "car", text: "Luxury Van" }`) |
| `overview` | `string` | Yes | 1–3 sentence summary shown on cards and details page |
| `itinerary` | `Array<{ day: number, title: string, description: string }>` | Yes | Ordered day-by-day plan (`day` starts at `1`) |
| `photos` | `string[]` | Yes | Gallery image URLs shown in `TourDetails` (minimum 1) |
| `badge` | `string` | **Optional** | Highlight pill shown top-left on `TourPackageCard` (e.g., `"Popular"`) |

---

## 2. `top10Destinations` (Array of Destinations)

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Yes | Unique sequential rank (`1`–`10`) |
| `name` | `string` | Yes | Destination title (e.g., `"Sigiriya Rock Fortress"`) |
| `subtitle` | `string` | Yes | Short tagline shown above heading |
| `description` | `string` | Yes | 2–4 sentence editorial description |
| `image` | `string` | Yes | Valid HTTPS landscape image URL |

---

## 3. Data Hygiene Rules
- Verify Wikimedia URLs use `https://upload.wikimedia.org/...` (not `thumb.wikimedia.org`).
- Keep `id` values unique and never reuse deleted IDs once links are shared externally.
- If a new `category` slug is added, update both `Header.jsx` dropdown links and `Home.jsx` filter tabs.
