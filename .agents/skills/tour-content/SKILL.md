---
name: tour-content
description: Safely add or update tour packages and destinations in src/utils/data.js while enforcing docs/ai/DATA_SCHEMA.md and verifying links, categories, and builds.
---

# Tourisum — Tour & Destination Content Workflow

Read `docs/ai/DATA_SCHEMA.md` before editing `src/utils/data.js`.

---

## 1. Validate Requirements
- Confirm whether the update targets `tourData` or `top10Destinations` in `src/utils/data.js`.
- Check existing `id` values so the new `id` is strictly unique and sequential.

## 2. Enforce Schema (`docs/ai/DATA_SCHEMA.md`)
- For **`tourData`**:
  - Include all required fields: `id`, `title`, `duration`, `category`, `route`, `image`, `features`, `overview`, `itinerary`, `photos`.
  - Verify `category` is one of `"1-day"`, `"3-day"`, `"5-day"`, `"7-day"`. If adding a new category, also update `src/components/Header.jsx` and `src/pages/Home.jsx`.
  - Ensure `itinerary` days start at `1` and increment consecutively.
- For **`top10Destinations`**:
  - Include all required fields: `id`, `name`, `subtitle`, `description`, `image`.
- **Image URL hygiene:** Use valid `https://` URLs (e.g., `https://upload.wikimedia.org/...`, never broken `thumb.wikimedia.org` hosts).

## 3. Verify & Report
1. Run `./scripts/verify.sh` to confirm lint and build pass.
2. Update `docs/product/CHANGELOG.md` if adding notable new packages or destinations.
3. Report the added/updated IDs, routes (e.g., `/tour/<id>`), and verification output.
