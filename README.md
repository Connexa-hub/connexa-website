# Connexa Universe — native website

The real Connexa website codebase (not a single static page): a routed
React + Vite + TypeScript app where every product is its own "world" with a
playable in-browser preview — no download needed to glimpse what's coming.

**Stack:** Vite · React 19 · TypeScript · React Router. Canvas + CSS 3D-feel
orbiting planets (no heavy 3D engine, fast on mid-range phones).

## Routes

| Route | World |
|---|---|
| `/` | Connexa Universe entrance — orbiting product planets |
| `/everneed` | Everneed marketplace simulation (shops → cart) |
| `/ungrid` | UNGRID launcher simulation (styles, disc knob, island) |
| `/boqquote` | BOQQuote estimate simulator |
| `/player` | Player · Lucent cinema/equalizer preview |
| `/omni` | Omni multi-agent flow |
| `/cairn` | Cairn encrypted vault preview |
| `/addis` | Addis wallet simulation |
| `/add-is` | Add-is bill payment simulation |
| `/unipay` | Unipay payment routing simulation |
| `/simgateway` | SimGateway signal-bridge simulation |
| `/founder` | Founder story |
| `/join` | Separate channel identity per audience |

Every world follows the fixed pattern:
**Hero → Try it live → What it does → Status → Join its own channel → Share.**
Status is honest: "building now / coming soon" or "reviving soon" — nothing
claims to be live until `live: true` in the data file.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # preview the production build
```

## How to edit (complex ways, simple doors)

- **Product copy / status / colours / channel links:** edit only
  `src/data/products.ts` — nav, orbit, world pages, Join page and footer
  all read from it. Paste a real WhatsApp Channel URL into a product's
  `channel.url` (or `connexaChannel.url`) and every join button updates.
- **Whole-site look:** design tokens in `src/styles/tokens.css`
  (colours, fonts, radius). Layout/components in `src/styles/global.css`.
- **A world's simulation:** `src/worlds/<slug>/index.tsx` — each world is
  self-contained; the shared frame is `src/components/WorldPage.tsx`.
- **Universe entrance:** `src/components/UniverseOrbit.tsx`
  (canvas starfield/rings + CSS planets with depth scaling + pointer tilt).

## Add a new screen / product

1. Add the product object to `src/data/products.ts`.
2. Copy a folder in `src/worlds/` to `src/worlds/<slug>/` and write its simulation.
3. Add one `<Route>` line in `src/App.tsx`.
Nav cards, orbit planet, footer and Join update automatically from the data.

## Deploy

**Vercel (recommended):** import the GitHub repo, framework preset "Vite",
build `npm run build`, output `dist`. `vercel.json` already rewrites all
routes to `index.html` so deep links like `/everneed` work. Add the custom
domain in Vercel → Settings → Domains when ready.

**GitHub Pages:** build with the repo sub-path, then publish `dist/`:
```bash
VITE_BASE=/connexa-website/ npm run build
```
Note: GitHub Pages has no SPA rewrites, so deep-link refreshes 404 unless a
`404.html` copy of `index.html` is added. Vercel avoids this.

## Identity rule

Connexa is the mother brand. Each audience gets its own channel
(Connexa = investors/builders, Everneed = sellers/shoppers,
UNGRID = launcher users, BOQQuote = builders) — never one link for everything.
