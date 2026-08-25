# Landing Australia

A city-by-city catalogue of useful Australian apps and web services. Sydney is the
pilot edition, separating essential official tools, popular local apps and genuinely
useful hidden gems into practical packs for transport, renting, safety and everyday life.

The product is designed to expand into additional city editions without diluting the
local relevance of each catalogue.

## Framework Choice [da66d04b900d]

This pilot uses **Vite + React + TypeScript**. The stack supports:

- Fast development experience with Vite's HMR
- Type safety with TypeScript
- Rich ecosystem with React
- First-class PWA support via `vite-plugin-pwa`
- Utility-first styling with Tailwind CSS

## Getting Started

## Cloudflare Workers deployment

The production site is configured as a Cloudflare Worker with static assets.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Static asset directory: `dist`
- Worker name: `landing-australia`
