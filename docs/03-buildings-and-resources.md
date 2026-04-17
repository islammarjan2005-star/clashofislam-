# 03 — Buildings and Resources

This document defines the resource economy and the full intended building catalogue. The prototype implements only the first five buildings; the rest are scoped for later phases.

## Resources

| Resource | Symbol | Role | Source | Sink |
|---|---|---|---|---|
| **Scrolls** (ilm) | 📜 | Knowledge currency | Madrasa, Library, Mosque (secondary) | Advanced building placement, Ilm Tree node unlocks |
| **Dinars** (gold) | 🟡 | Trade currency | Mosque (zakat flow), Market | Most building upgrades, cosmetics (premium tier) |
| **Bricks** | 🟫 | Construction material | Brickyard (Phase 2), quest rewards | Placing and upgrading buildings |
| **Dates** (food) | 🌴 | Population / morale | Tent, Well, Farm (Phase 2) | Population growth, upkeep (Phase 2) |

### Production formulas

Each building has a `baseProduction` vector (amounts per tick, per resource). When a building is at level `L`, its effective production is:

```
production(L) = baseProduction × upgradeScale ^ (L - 1)
```

where `upgradeScale` is a per-building constant (typically 1.5–1.7). This gives exponential returns per level but is balanced by the fact that each level costs a correctly answered knowledge question — so the ceiling is the player's learning.

### Spending

Costs are simple and visible. Placing a building costs its `baseCost`. Upgrading costs `upgradeCost(building)` which scales linearly or mildly with level (the prototype uses `bricks: 20 × level`). Dates are a future upkeep vector (Phase 2 — not applied in the prototype).

### Offline production (design-only; not in prototype)

While the player is away, buildings produce at 50% rate for up to 8 hours. Returning players see an "accumulated offline ilm" screen with a single tap to collect. This is a comfort feature, not a wall-skip — the player could earn the same by just leaving the tab open.

## Building catalogue

### Prototype set (Phase 1 — implemented)

| Kind | Ilm branch | Produces | Costs | Role |
|---|---|---|---|---|
| `tent` | Fiqh & Akhlaq | dates | 10 bricks | Starter housing. Given free at game start. |
| `well` | Golden Age Science | dates, scrolls (small) | 15 bricks | Infrastructure: irrigation + a small geography/science footprint. |
| `madrasa` | Quran & Sunnah | scrolls | 30 bricks | The primary scroll producer. Upgrades deeply embed Quran learning. |
| `library` | Golden Age Science | scrolls (higher), dinars (small) | 50 bricks | The Library of Baghdad motif. Surfaces Discovery Cards (Phase 2). |
| `mosque` | Aqeedah | dinars, scrolls (small) | 80 bricks, 30 scrolls | The town hall. Higher-level mosques buff the whole city (Phase 2). |

### Full catalogue (design — Phase 2 and beyond)

| Kind | Ilm branch | Role |
|---|---|---|
| `farm` | Fiqh & Akhlaq | Dates production at scale; upkeep sink |
| `brickyard` | Fiqh & Akhlaq | Brick production (currently only quest reward) |
| `market` (suq) | Fiqh & Akhlaq | Dinars + trade; quest-giver for merchant arcs |
| `hammam` | Fiqh & Akhlaq | Hygiene/health ethics content; city morale buff |
| `observatory` | Golden Age Science | Islamic calendar content, astronomy, seasonal events |
| `hospital` (bimaristan) | Golden Age Science | Medical ethics content; recovery buff after disasters |
| `caravanserai` | Seerah | Trade route content; links neighbouring cities |
| `fountain` (sabil) | Aqeedah | Small morale buff; charity content |
| `grand_mosque` | Aqeedah | City-wide buff; cornerstone of Caliphate Capital prestige |
| `wonder` | per capital skin | Shared guild build (see `06-social-ummah-guilds.md`) |

## Building personalities

Each building should feel like a distinct institution, not a reskinned production node. This is enforced by giving each building a **discovery** pool: short pop-up cards about Muslim scholars, mathematical concepts, astronomical findings. The discovery pool surfaces content tagged to the building's branch. The library surfaces Golden-Age polymath stories. The mosque surfaces hadith. The observatory surfaces astronomy. The player learns passively by watching their city work.

Discovery Cards are a Phase 2 feature. For the Phase 1 prototype, the quiz on upgrade is the only knowledge-surface; but the architecture in `src/data/` is designed so that adding Discovery Cards is just authoring a new JSON file with a similar schema to `questions.json`.

## Placement rules

- The grid is bounded (10×10 in the prototype; larger in production).
- Each building occupies exactly one tile.
- A tile is either empty or holds one building.
- Buildings cannot overlap and cannot be placed outside the grid.
- No rotation; isometric art can handle all four facings but this is a Phase 2 polish item.
- No demolition in Phase 1; this is a contentious UX question (refund? partial refund? none?) that deserves its own design pass.

## What the prototype demonstrates

The prototype ships the five-building set, the four resources, the production formula, a single fixed grid, and the upgrade-via-quiz flow. Everything else in this document is roadmap — documented here so the prototype code's architecture can be designed to accommodate it without rewrites.
