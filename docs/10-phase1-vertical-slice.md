# 10 — Phase 1 Vertical Slice

This document is the acceptance spec for the playable prototype in this repository. It captures what must be true for the slice to be considered complete.

## What the slice is

A single HTML page hosting an isometric city-builder prototype with exactly one loop demonstrated end-to-end: **place building → resources tick → upgrade requires answering a knowledge quiz → correct answer levels the building up**.

## What it demonstrates

- The game's core thesis is implementable in a browser using a modern TypeScript / PixiJS / Vite stack.
- The upgrade-gated-by-knowledge mechanic feels _right_ — learning earns the upgrade, wrong answers teach rather than punish.
- The state model, save/load, and renderer are modular enough that Phase 2 (Ilm Tree, more buildings, real art) can be layered in without a rewrite.

## What it does not attempt

- Multiplayer, accounts, networking.
- Prestige (Caliphate Capitals).
- A full Ilm Tree UI — quiz is only surfaced on building upgrade.
- Monetisation, cosmetics, ads, supporter tier.
- Real art, audio, voice narration, fonts, localisation.
- More than five building kinds.
- Upkeep, demolition, moving buildings.
- Day/night visuals (there is a Day counter only).
- Mobile or touch polish; desktop Chromium / Firefox is the target.
- Accessibility beyond semantic HTML.

These are not forgotten. Each has a home in `/docs/` and a phase in `09-roadmap-and-phases.md`.

## Functional acceptance criteria

These must all be true after `npm install && npm run dev`:

1. **Grid renders.** A 10×10 isometric diamond grid is visible and centred.
2. **Starter state.** A single `tent` building exists at tile (5, 5). Starting resources: `bricks: 50`, `dates: 10`, `scrolls: 0`, `dinars: 0`.
3. **HUD live.** A top bar shows all four resources and a `Day` counter. Values update each second without page reload.
4. **Resource tick.** The starter tent produces dates over time; the HUD's `dates` value increases visibly.
5. **Build menu.** A bottom bar shows five building buttons with labels and costs. Buttons disable or visibly reject when the player cannot afford them.
6. **Affordable placement.** Clicking a building button enters placement mode. Clicking an empty tile places the building, spends the resource cost, and the new building begins ticking its production.
7. **Rejection — unaffordable.** Attempting to place a building the player cannot afford is rejected with a clear visual indicator.
8. **Rejection — occupied tile.** Attempting to place a building on an occupied tile is rejected; no state changes.
9. **Building panel.** Clicking a placed building opens a right-side panel showing kind, level, current production per tick, next-level cost, and an **Upgrade** button.
10. **Upgrade opens quiz.** Clicking Upgrade opens a centre modal with a prompt and four choices. The question is drawn preferentially from the building's associated Ilm branch.
11. **Correct answer.** Selecting the correct answer:
    - shows a brief success state,
    - shows the question's explanation (as reinforcement, not only on wrong),
    - closes the modal,
    - increments the building's level,
    - scales the building's production on the next tick.
12. **Wrong answer.** Selecting a wrong answer:
    - shows the explanation calmly and fully,
    - draws a new question,
    - does **not** increment the building's level,
    - does **not** consume any resource cost,
    - can be retried indefinitely.
13. **Branch biasing.** Upgrading a madrasa tends to surface `quran_sunnah` questions; mosque surfaces `aqeedah`; library and well surface `golden_age`; tent surfaces `fiqh_akhlaq`.
14. **Persistence.** After placing a couple of buildings, upgrading one, and hard-refreshing the browser, the state (buildings, levels, resources, day counter) is restored from `localStorage` exactly.
15. **Reset.** A Reset button on the HUD, after confirmation, clears `localStorage` and returns to the starter state.
16. **Production build.** `npm run build` succeeds with zero TypeScript errors. `npm run preview` serves a working prototype identical to `npm run dev`.

## Non-functional criteria

1. **Architecture.** `src/engine`, `src/game`, `src/ui`, `src/data`, `src/types` separation is preserved. No circular imports. No rendering code in `game/`; no state mutation in `engine/`.
2. **Red line preserved.** No function anywhere in the codebase takes a payment and grants an upgrade. The only path from Upgrade-click to building-level-up is through a correct quiz answer.
3. **Extensibility.** Adding a sixth building kind requires editing `buildings.json` and optionally adding questions — not editing rendering or state logic.
4. **Save-compat.** The `GameState.version` field is present in saved data so future schema changes can migrate cleanly.
5. **No PII.** The prototype sends no data anywhere. `localStorage` is the only persistence.

## Out-of-scope, explicitly noted

If a playtester asks "where is the Ilm Tree?" or "can I fight other players?" the answer is "Phase 2 / Phase 4." That question demonstrates the prototype is compelling enough to want more — which is itself a pass.

## Success signal

The prototype is successful when a first-time player, given no explanation, places a few buildings, triggers an upgrade, answers the quiz, and _smiles_ — either because they were right and felt the little dopamine of learning, or because they were wrong and read the explanation and felt they learned something new. That emotional click is the thing the Phase 1 slice is designed to produce.
