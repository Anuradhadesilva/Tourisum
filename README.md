# SL Tours Sri Lanka (`Tourisum`)

A modern tourism showcase and tour-booking web application for **SL Tours Sri Lanka**, built with React 19, Vite 8, Tailwind CSS v4, and React Router 7.

---

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Routing:** `react-router-dom` v7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + `Outfit` Google Font
- **Icons:** `lucide-react`
- **Linting:** `oxlint`

---

## Quick Start

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Lint code
npm run lint

# Build for production
npm run build

# Run full verification gate (lint + build)
./scripts/verify.sh
```

---

## Project Structure

```text
├── AGENTS.md                 # AI agent entry point
├── scripts/verify.sh         # Unified lint + build verification gate
├── docs/                     # Canonical engineering & product documentation
│   ├── ai/                   # Standards, architecture, design system, schemas
│   └── product/              # Roadmap & changelog
├── .agents/                  # Always-on AI rules and on-demand skills
└── src/
    ├── App.jsx               # Root layout & route definitions
    ├── components/           # Shared UI components (exported via index.js)
    ├── pages/                # Route-level pages
    ├── utils/data.js         # Tour packages & top 10 destinations data
    ├── hooks/                # Custom React hooks
    └── services/             # Future API / booking integrations
```

---

## Documentation

See [docs/README.md](docs/README.md) for the complete documentation index.
