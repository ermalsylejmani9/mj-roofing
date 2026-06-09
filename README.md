# M&J Services — Roofing Supplies

Marketing website for **M & J Services Roofing Supplies**, a roofing supply shop in Colchester, Essex.

🔗 **Live:** https://mj-roofing.vercel.app

## About

A single-page site with a dark, industrial "trade brand" aesthetic (charcoal + amber). Showcases the product range, tile-matching service, customer reviews and trade-counter details, with a phone-first conversion path.

- **Business:** M & J Services Roofing Supplies
- **Location:** 7 Grange Way, Colchester CO2 8HG
- **Phone:** 01206 864056

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React 19 + TypeScript
- [Framer Motion](https://www.framer.com/motion/) for scroll & entrance animation
- CSS custom properties for design tokens
- Deployed on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint |

## Structure

```
app/            App Router entry (layout, page, globals)
components/     Section components (Hero, Products, Reviews, …)
public/         Static assets
```

## Deployment

Pushes to `main` deploy automatically via Vercel's Git integration. The build is fully static and needs no environment variables.
