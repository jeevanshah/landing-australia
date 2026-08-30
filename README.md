# Landing Australia

A city-by-city catalogue of useful Australian apps and web services. Sydney is the
pilot edition, separating essential official tools, popular local apps and genuinely
useful hidden gems into practical packs for transport, renting, safety and everyday life.

The product is designed to expand into additional city editions without diluting the
local relevance of each catalogue.

## Location-aware catalogue

The catalogue currently supports Sydney, Melbourne, Brisbane, Perth and Adelaide.
`src/data/catalogue.ts` is the single source of truth: national apps are defined once,
while state and city apps carry explicit geographical scope. Each location configuration
contains only its label, state and curated starter-pack IDs.

Selected location, installed apps and starter-pack progress are stored locally in the
browser. Direct location routes use `/apps/{city}` and are handled by the existing
single-page application fallback.

## Framework Choice [da66d04b900d]

This pilot uses **Vite + React + TypeScript**. The stack supports:

- Fast development experience with Vite's HMR
- Type safety with TypeScript
- Rich ecosystem with React
- First-class PWA support via `vite-plugin-pwa`
- Utility-first styling with Tailwind CSS

## Getting Started

- `npm run dev` — start the local Vite server
- `npm run validate` — validate catalogue scope, starter packs, links and TypeScript
- `npm run build` — create the production build

## Cloudflare Workers deployment

The production site is configured as a Cloudflare Worker with static assets.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Static asset directory: `dist`
- Worker name: `landing-australia`
