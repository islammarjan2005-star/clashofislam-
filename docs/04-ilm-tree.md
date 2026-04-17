# 04 — The Ilm (Knowledge) Tree

The Ilm Tree is the game's long-form knowledge spine. It persists across prestiges. It is where the player's lifetime learning accumulates.

## Shape

Five trunks, branching into dozens of nodes each. The five trunks are the Ilm branches from `02-knowledge-system.md`:

- 🕌 **Aqeedah**
- 📖 **Quran & Sunnah**
- 🌍 **Seerah**
- 🔬 **Golden Age Science**
- ⚖️ **Fiqh & Akhlaq**

Each branch is drawn as a stylised calligraphic tree in the Ilm Tree UI — roots at the bottom, nodes as gilded medallions, connecting lines in manuscript-style ink.

## Nodes

Every node is a **quest arc**, not a single question. A typical node has:

1. **Two or three story cards** — short prose (2–4 paragraphs each), optionally narrated in audio (Duolingo-style warm voice), with a single illustration.
2. **A challenge** — usually 3–5 questions drawn from the questions bank, tagged to this node.
3. **An unlock reward** — scrolls, dinars, a new building variant, or a Discovery Card for the city.

Examples of nodes:

- *Aqeedah → The 99 Names* — three story cards on Ar-Rahman, Al-Hakim, As-Salam; a 5-question challenge; unlocks a calligraphic mosque ornament cosmetic.
- *Quran & Sunnah → Surah Al-Fatihah* — three story cards on the opening, its place in prayer, and common translations; a 5-question challenge.
- *Seerah → The Hijrah* — four story cards on the migration to Medina; a 6-question challenge; unlocks the first upgrade tier of the caravanserai building.
- *Golden Age Science → Al-Khwarizmi and the birth of algebra* — three story cards on the House of Wisdom and the origin of the word "algorithm"; 5-question challenge; unlocks the Library Level 4 visual upgrade.
- *Fiqh & Akhlaq → The Rights of Neighbours* — three story cards citing the relevant hadith, with the plurality of madhhab interpretation noted; a 4-question challenge.

## Gating

Nodes unlock in a tree structure: each node's prerequisites are the nodes connected to it below. A player must clear the foundations before moving up. There is no way to skip a node; there is no premium-currency unlock. This is the same red line as the upgrade quizzes.

## Progression pacing

An Ilm Tree node takes an average player roughly 5–10 minutes to complete. A branch has ~15 nodes at launch. Across all five branches that's ~6–12 hours of committed learning content — more than enough to sustain months of casual play, given the moment-to-moment and session loops surface nodes gradually via quests.

## Persistence across prestige

The Ilm Tree is **the** thing that survives a Caliphate-Capital prestige reset (see `05-prestige-caliphate-capitals.md`). The city resets; the learning does not.

This is an intentional philosophical statement: civilisations rise and fall, but _ilm_ endures. It is also a smart design choice — it makes learning feel permanent and cumulative, and gives the prestige system emotional weight.

## Relationship to the upgrade-quiz

The upgrade-quiz on each building draws from the same question pool, tagged to the building's branch. A player who has cleared more Ilm Tree nodes in a branch sees harder-tier questions on buildings of that branch, because their mentor (the game) knows they can handle it. The inverse also holds: if a player has cleared zero nodes in a branch, they stay on tier-1 questions indefinitely until they start clearing nodes.

The upgrade-quiz is the random-encounter; the Ilm Tree is the campaign. They share a content library but have different pacing.

## Scholar of the Week (social hook)

Each week, each Ummah guild (see `06-social-ummah-guilds.md`) can nominate one member as Scholar of the Week — a small recognition for the player who cleared the most Ilm Tree nodes in the past seven days. No exclusive rewards, just a cosmetic frame and a nod from the community. This is a low-stakes, high-dignity status carrot.

## Not in the prototype

The Ilm Tree UI is **not** in the Phase 1 prototype. The prototype surfaces the quiz only on building upgrade. The tree is documented here so its content structure (story card + challenge + reward per node) informs how questions are tagged — the `tags?: string[]` field on a `Question` is designed to support future clustering into tree nodes without reauthoring.

See `09-roadmap-and-phases.md` for when the Ilm Tree UI lands (Phase 2).
