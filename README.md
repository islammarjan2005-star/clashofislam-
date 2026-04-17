# Ummah Rising

A free-to-play isometric city-builder set in a stylised Islamic golden age world. You are the newly appointed leader of a small desert settlement — a handful of tents around a well — tasked with growing it into a thriving civilisation of mosques, madrasas, libraries, markets, observatories and hospitals.

> **The core thesis:** the city grows because the player grows. You cannot build a bigger civilisation than your knowledge can support. Every upgrade is gated by a genuine Islamic-knowledge question — the learning _is_ the unlock.

## This repository

This repo contains two things:

1. **A structured Game Design Document** under [`/docs/`](./docs/) covering the full vision — vision, core loop, knowledge system, buildings, resources, the Ilm Tree, prestige (Caliphate Capitals), co-op guilds, monetisation ethics, art direction, and the phased roadmap.
2. **A playable browser prototype** (this `src/` tree) that demonstrates a single mechanic end-to-end: the **build loop + knowledge gate**. Place buildings on an isometric grid, watch resources tick up over time, and upgrade a building by correctly answering a knowledge-checkpoint quiz drawn from the relevant branch of Islamic learning.

The prototype uses placeholder graphics (coloured iso diamonds with text labels) — no art assets yet. The point is to prove the mechanic, not to ship the game.

## Stack

- TypeScript (strict)
- [Vite](https://vitejs.dev/) for dev server & build
- [PixiJS v8](https://pixijs.com/) for world rendering
- DOM + CSS for HUD / menus / modals (layered over the Pixi canvas)
- `localStorage` for save/load — no backend

## Run it

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

```bash
npm run build     # typecheck + production build
npm run preview   # serve the production build locally
npm run typecheck # just the TS typecheck
```

## Vertical-slice scope (what's in this build)

- 10×10 isometric grid with placeable buildings
- 5 building types: `tent`, `well`, `madrasa`, `library`, `mosque` — each tied to one branch of Islamic knowledge
- 4 resources: `scrolls`, `dinars`, `bricks`, `dates` (bricks are spent; others tick)
- Upgrade flow: click a building → side panel → **Upgrade** → knowledge-quiz modal → correct answer levels it up, wrong answer shows the explanation and re-draws a new question
- 15 seed questions (3 per Ilm branch) in `src/data/questions.json`
- Save/load to `localStorage`; Reset button to wipe and start over

### Explicitly out of scope for this slice

Multiplayer, backend, accounts, prestige/reskins, the full Ilm Tree UI, monetisation, real art, audio, more than 5 building types, upkeep/demolition, day/night visuals, mobile polish, localisation. See [`docs/10-phase1-vertical-slice.md`](./docs/10-phase1-vertical-slice.md) for the acceptance criteria and [`docs/09-roadmap-and-phases.md`](./docs/09-roadmap-and-phases.md) for what comes next.

## Important ethical note

Every knowledge question shipped with the game is a theological artefact. The quiz bank in `src/data/questions.json` is a seed for prototyping; before any public release, every item must pass a scholarly-review pipeline as described in [`docs/02-knowledge-system.md`](./docs/02-knowledge-system.md) and [`docs/07-monetisation-and-ethics.md`](./docs/07-monetisation-and-ethics.md). And one rule is a hard line: **knowledge gates are never skippable for money.**

## License

Not yet licensed. All rights reserved during prototyping.
