# 05 — Prestige: Caliphate Capitals

Once a city reaches sufficient size and maturity, the player can elect to declare it a **Caliphate Capital** — a prestige-style soft reset that keeps the Ilm Tree progress, cosmetic unlocks, and player identity, but resets the city itself and reskins the world with a new historical civilisation.

## Why prestige at all?

1. **Replayability.** The moment-to-moment loop has diminishing returns once a city is built out. Prestige gives the player reason to build again.
2. **Content diversity.** Each Caliphate Capital reskin introduces new visual language, new building variants, new scholars, and new quest content — honouring the fact that Islam was never one monolith but a civilisation across continents.
3. **Meta-goal.** Prestige gives the meta loop a visible, aspirational ceiling that the player can count down to.

## What resets, what persists

**Resets:**
- The city itself (all buildings, all placed cosmetics).
- Non-premium resources (scrolls, dinars, bricks, dates).

**Persists:**
- The entire Ilm Tree and all its progress.
- All cosmetic unlocks earned.
- The player's identity, name, leaderboards Ilm Score.
- Ummah guild membership.
- **A small starting gift:** one "Heritage" building from the previous capital — a visual reminder that each civilisation is built on the last.

## The four capitals at launch

Each capital has its own visual identity, palette, architectural language, named scholars, and at least one exclusive quest storyline.

### 1. Abbasid Baghdad (8th–13th century)

- **Palette.** Warm sandstone, indigo minarets, gilded domes.
- **Signature buildings.** The House of Wisdom (library variant), Bab al-Baghdad gate cosmetic, tiered observation tower.
- **Featured scholars.** Al-Khwarizmi, Al-Razi, Al-Kindi, the translators of the House of Wisdom.
- **Storyline.** The Translation Movement — a multi-node Ilm Tree arc about the Greek / Persian / Indian text translation project.

### 2. Andalusian Córdoba (8th–15th century)

- **Palette.** Whitewash, cypress green, terracotta roof, Mediterranean blue.
- **Signature buildings.** The Mezquita-style arched mosque, Moorish garden courtyard, the Alhambra-style palace cosmetic.
- **Featured scholars.** Ibn Rushd (Averroes), Ibn Hazm, Al-Zahrawi, Ibn Tufail.
- **Storyline.** Convivencia — a multi-node arc on the cultural exchange of Muslim, Jewish, and Christian scholars in Iberia, framed honestly (including its tensions, not just its romance).

### 3. Ottoman Istanbul (14th–20th century)

- **Palette.** Blue-green Iznik tile, deep red, silver minarets, Bosphorus gold.
- **Signature buildings.** Sinan-style mosque domes, covered grand bazaar, cascading hammam complex.
- **Featured scholars.** Sinan (architect), Piri Reis (cartographer), Taqi al-Din (astronomer), Katip Çelebi.
- **Storyline.** The Sinan arc — a multi-node quest about Mimar Sinan's architecture, with a city-scale wonder to build.

### 4. Malian Timbuktu (13th–16th century)

- **Palette.** Sub-Saharan ochre, mud-brick tan, baobab green, deep river blue.
- **Signature buildings.** The Djinguereber mosque silhouette, mud-brick minaret with protruding wooden beams, caravanserai with salt-trade motif.
- **Featured scholars.** Ahmed Baba, the scholars of Sankoré, the manuscript traditions of the Songhai empire.
- **Storyline.** The Sankoré arc — a multi-node quest on the manuscript heritage of Timbuktu, centred on the preservation of learning.

A deliberate design choice across the four: include one capital from sub-Saharan Africa, to push back on the common Western-Asian-only framing of "Islamic civilisation."

## Prestige flow (UX)

1. The "Declare Caliphate Capital" action becomes available only after:
   - City size threshold reached (e.g. 40 buildings in the final game, 1/10th that in testing).
   - At least one building of every core kind.
   - Minimum Ilm Tree progress in every branch (e.g. 3 nodes per branch).
2. On declare, a cinematic plays: the current capital's skyline dissolves into a manuscript illustration, which then folds into the skyline of the next capital.
3. The player chooses which capital to migrate to next from the remaining pool.
4. The city resets to an empty grid with the appropriate historical reskin and a single Heritage building from the previous capital.
5. Ilm Tree, Ilm Score, cosmetics, and guild membership are preserved.

## Repeat prestige

Once a player has visited all four capitals, the cycle can repeat — with each return to a capital unlocking a further visual tier and deeper quest content. The fifth-visit Baghdad looks different from the first-visit Baghdad, and the quests surfaced are from a deeper tier of the Ilm Tree.

This is how the game stays alive for players who play for years.

## Not in the prototype

None of the prestige system is implemented in Phase 1. The prototype is a single city in a single visual style. The prestige system is architecturally anticipated by:

- `GameState.version` in save data (so save migrations across prestige schema can work).
- Building kinds defined by `BuildingKind` string enum, so adding skins doesn't break existing saves.
- The Ilm Tree being a separate persistent structure (not yet written, but designed to live beside `GameState` in a separate `localStorage` key).

See `09-roadmap-and-phases.md` for when prestige lands (Phase 3).
