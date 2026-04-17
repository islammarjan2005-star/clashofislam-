# 09 — Roadmap and Phases

This document lays out the phased build plan for Ummah Rising from the current prototype through public release and beyond. Phase dates are deliberately omitted — this is a shape, not a schedule.

## Phase 0 — Concept (this repository, complete)

- ✅ Game design document written (`/docs/00-vision.md` through `10-phase1-vertical-slice.md`).
- ✅ Commercial and ethical constraints documented and locked (`07-monetisation-and-ethics.md`).

**Exit criteria.** A reader unfamiliar with the project can read the `/docs/` tree in under an hour and understand the game's thesis, mechanics, and ethics.

---

## Phase 1 — Mechanic prototype (this repository, in progress)

**Goal.** Prove the core thesis is implementable and compelling in a browser.

- ✅ Isometric grid + placement.
- ✅ Resource tick.
- ✅ Upgrade flow gated by a knowledge quiz drawn from an Ilm branch.
- ✅ 5 building kinds, 4 resources, 15 seed questions.
- ✅ localStorage save/load.
- ✅ Placeholder visuals (coloured iso diamonds).

**Exit criteria.** A playtester can sit down, understand the loop in under a minute, feel the emotional click of "oh — the learning is the unlock," and want to see more. See `10-phase1-vertical-slice.md` for exact acceptance criteria.

---

## Phase 2 — Content expansion and Ilm Tree

**Goal.** Go from "a mechanic" to "a small but complete game" — still single-player, but with enough content to sustain many hours of play.

- **Ilm Tree UI.** Full five-branch tree with story cards, per-node challenges, and visible progress.
- **Question bank expansion.** 400–600 items across the five branches with full source citation; scholarly review pipeline live.
- **Expanded building catalogue.** Add farm, brickyard, market, hammam, observatory, hospital, caravanserai, fountain. Full list in `03-buildings-and-resources.md`.
- **Quests.** Daily and chain quests that direct the player at specific Ilm Tree nodes or building upgrades.
- **Discovery Cards.** Passive knowledge pop-ups surfaced by library, observatory, mosque.
- **First-party art pass.** Real isometric art replacing the placeholder diamonds. Animated sprites for key buildings.
- **First-party audio pass.** Ambient score, UI SFX, optional adhan-at-dawn.
- **Accessibility.** Text scaling, high-contrast, colourblind-safe, voiceover toggle.

**Exit criteria.** A player can sustain 10+ hours of engaged play without repeating content, and a teacher could assign a specific Ilm Tree branch as homework and verify completion.

---

## Phase 3 — Prestige and commercial readiness

**Goal.** The game is shippable as a commercial product.

- **Caliphate Capital prestige.** Declare prestige, migrate to a new capital, reskin. All four capitals implemented: Abbasid Baghdad, Andalusian Córdoba, Ottoman Istanbul, Malian Timbuktu. See `05-prestige-caliphate-capitals.md`.
- **Cosmetic store.** Skins, outfits, city decorations — always cosmetic only. See `07-monetisation-and-ethics.md`.
- **Supporter subscription.** Monthly tier at £2.99–£4.99 with doubled passive production, cosmetic frame, ad removal.
- **Time-skip gems.** Optional currency for skipping production wait times. Never for skipping knowledge.
- **Guardian dashboard.** Parents can see play and spend.
- **Localisation.** English, Arabic, Urdu, Turkish, French, Bahasa Malay at launch.
- **Platform targets.** iOS and Android app stores; browser build retained as the web entry point.

**Exit criteria.** A complete player can start a new game, play to prestige, migrate to a new capital, and feel that meta-progression landed. Launch is ready when the game passes full QA including an external scholarly review of all shipping content.

---

## Phase 4 — Social and competitive

**Goal.** Add community depth without breaking the ethics.

- **Accounts.** Email, social, or guardian-linked child account.
- **Ummah guilds** (30 players) with chat, gifts, Ayah of the Day, Scholar of the Week.
- **Shared Wonders.** Multi-day cooperative builds requiring pooled resources and knowledge completions.
- **Global leaderboard** — Ilm Score only.
- **Regional leaderboards** for belonging.
- **Moderation infrastructure.** Content filter, human review queue, scholarly adjudication SLA.

**Exit criteria.** A player can join a guild, contribute to a Wonder, and feel the social identity.

---

## Phase 5 — Institutional tier

**Goal.** Unlock the realistic scale path: schools and mosque youth programmes.

- **School licences.** Institutional pricing; teacher dashboards; assignment flow for Ilm Tree nodes as homework; class leaderboards (internal, not global).
- **Mosque youth programme tier.** Shared guilds for a youth group; programme-leader tooling.
- **Curriculum alignment documents.** Mapping Ilm Tree content to mainstream Islamic-studies curricula across several regions.
- **Teacher content tooling.** The ability for a vetted teacher to author a private Ilm Tree branch for their class (going through the same scholarly-review flow before being shared beyond the class).

**Exit criteria.** A school can license the product and deploy it to a year group as a supplementary learning tool.

---

## Phase 6+ — Ongoing

Once the game is live, ongoing work is:

- **Content addition.** New Ilm Tree nodes, new Caliphate Capitals beyond the launch four (candidates: Umayyad Damascus, Fatimid Cairo, Mughal Delhi, Sokoto Caliphate, modern-era Muslim cities), new quest storylines.
- **Seasonal events.** Ramadan, Eid al-Fitr, Eid al-Adha, Hajj — themed limited-time content that is free to all.
- **Community content.** Curated Scholar-of-the-Week features, community manuscript arts.
- **Sustained moderation and review.** Scholarly review is not a one-time gate; it is a continuous process.

---

## What determines phase transitions

Each phase transition is gated by **qualitative criteria** — not arbitrary calendar dates:

1. The current phase's exit criteria are met.
2. A user-testing pass with real Muslim families (and, for Phase 5, real teachers) produces genuine positive signal.
3. The scholarly advisory board signs off on any new content shipped in the phase.
4. No open **red-line breaches** in the shipped build — e.g. no accidental pay-to-skip-knowledge pathway has crept in through a refactor.

Phases may overlap. Art and audio production (Phase 2) can begin while mechanic expansion (also Phase 2) is ongoing. But public launch (end of Phase 3) requires _all_ Phase 3 criteria simultaneously.
