# Connexa Universe — native website

The real Connexa website codebase: a routed React + Vite + TypeScript app
where every product is its own "world" with faithful screens rebuilt from
the product's real UI and design tokens — no fake simulations.

**Stack:** Vite · React 19 · TypeScript · React Router. Canvas + CSS
3D-feel orbiting planets (no heavy 3D engine, fast on mid-range phones).

## Routes

| Route | World |
|---|---|
| `/` | Connexa Universe entrance — orbiting product planets |
| `/buildora` | Buildora construction workspace |
| `/boqquote` | BOQQuote estimates and BOQ |
| `/ungrid` | UNGRID free-form launcher |
| `/cairn` | Cairn contacts and call archive |
| `/player` | Player · Lucent video player |
| `/everneed` | Everneed marketplace |
| `/omni` | Omni multi-agent workspace |
| `/addis` | Addis wallet |
| `/add-is` | Add-is bill payment |
| `/unipay` | Unipay payment routing |
| `/simgateway` | SimGateway signal bridge |
| `/founder` | Founder story |
| `/join` | Separate channel identity per audience |

Every world follows the fixed pattern:
**Hero → Inside the product → What it does → Status + download →
Join its own channel → Share.**
Status is honest: "building now / coming soon" or "reviving soon" —
nothing claims to be live until `live: true` in the data file, and test
builds are labelled as test builds.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # preview the production build
```

## How to edit (complex ways, simple doors)

- **Product copy / status / colours / channel + download links:** edit
  only `src/data/products.ts` — nav, orbit, world pages, Join page and
  footer all read from it.
- **Whole-site look:** design tokens in `src/styles/tokens.css`
  (colours, fonts, radius). Layout/components in `src/styles/global.css`.
- **A world's screens:** `src/worlds/<slug>/index.tsx` — each world is
  self-contained; the shared frame is `src/components/WorldPage.tsx`.
  Sections whose real screens are still being prepared use the honest
  shell in `src/worlds/ShellWorld.tsx` — no simulated screens.
- **Universe entrance:** `src/components/UniverseOrbit.tsx`
  (canvas starfield/rings + CSS planets with depth scaling + pointer tilt).

## Add a new screen / product

1. Add the product object to `src/data/products.ts`.
2. Copy a folder in `src/worlds/` to `src/worlds/<slug>/` and write its
   faithful screens from the product's real UI and tokens.
3. Add one `<Route>` line in `src/App.tsx`.
Nav cards, orbit planet, footer and Join update automatically from the data.

## Domain and contact

Public website: https://connexahub.dpdns.org (www also works). The
hosting address is hosting only — never use it in public copy.
Split project emails, all @connexahub.dpdns.org: Connexa Hub general
hello@, founder/work isreal@, partners partners@, Everneed everneed@ /
support@ / sellers@, UNGRID ungrid@, UNGRID CITY ungridcity@, Addis
addis@, Omni omni@, SimGateway simgateway@, Unipay unipay@, Akinsoft
akinsoft@, Buildora buildora@, BOQQuote boqquote@, Cairn cairn@,
Lucent lucent@. Each project uses only its own address; a project with
no assigned address uses hello@ labelled Connexa Hub general.

## Deploy

**Vercel (recommended):** import the GitHub repo, framework preset "Vite",
build `npm run build`, output `dist`. `vercel.json` already rewrites all
routes to `index.html` so deep links like `/buildora` work. Public domain connexahub.dpdns.org is attached; the hosting address remains hosting only.

**GitHub Pages:** build with the repo sub-path, then publish `dist/`:
```bash
VITE_BASE=/connexa-website/ npm run build
```
Note: GitHub Pages has no SPA rewrites, so deep-link refreshes 404 unless a
`404.html` copy of `index.html` is added. Vercel avoids this.

## Identity rule

Connexa is the mother brand and presents only Connexa and product
identity — on this site, in every repository, and in every product.
Each audience gets its own channel (Connexa = investors/builders,
Everneed = sellers/shoppers, UNGRID = launcher users, BOQQuote =
builders) — never one link for everything. See `COLLABORATION.md`.
