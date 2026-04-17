# 01 — Core Loop

The game has three nested loops: moment-to-moment, session, and meta. Each one feeds the one above.

## 1. Moment-to-moment loop (seconds to minutes)

```
┌─ Resources tick ───────────────────────────────────┐
│  buildings produce scrolls / dinars / dates        │
│  HUD updates live                                  │
└────────────────┬───────────────────────────────────┘
                 │
         player notices surplus
                 │
                 ▼
         opens the Build Menu
                 │
                 ▼
      places a new building ◄──── costs bricks
                 │                (and sometimes scrolls)
                 ▼
        new building ticks too
                 │
                 ▼
    wants a building to be stronger
                 │
                 ▼
     clicks building → Upgrade
                 │
                 ▼
     ╔══════════════════════════╗
     ║  KNOWLEDGE CHECKPOINT    ║  ← the core thesis
     ║  quiz drawn from the     ║    made mechanical
     ║  building's Ilm branch   ║
     ╚══════════╦═══════════════╝
                │
      ┌─────────┴─────────┐
      ▼                   ▼
   correct              wrong
      │                   │
   level +1        show explanation
   production        draw new Q
   scales                 │
      │                   │
      └─────────┬─────────┘
                ▼
           back to tick
```

The critical move is that failure is not punishing. Getting a question wrong does not consume a resource or set the player back; it re-routes to a brief explanation and draws a fresh question. The cost of failure is the time to learn. The reward for learning is civilisational growth.

## 2. Session loop (a single play session, 10–30 minutes)

Within a session, a player typically:

1. Opens the game and sees their city has accumulated resources while away (bounded offline production; see `03-buildings-and-resources.md`).
2. Collects quests — "build a second madrasa," "upgrade any library to level 3," "answer 5 Golden Age Science questions correctly in a row."
3. Places 2–4 new buildings.
4. Triggers 2–5 upgrade quizzes.
5. Notices a "Discovery Card" surfaced by their library or observatory — a short story card about a Muslim scholar, a mathematical concept, an astronomical finding — and taps it to read.
6. Claims quest rewards and either closes the game or continues.

Each session should end on a forward hook: a quest nearly complete, a discovery card half-read, an upgrade-timer almost done. Never on a wall.

## 3. Meta loop (across many sessions, weeks to months)

Across sessions:

1. The city grows in size, complexity, and visual density.
2. The **Ilm Tree** fills out, branch by branch. Each node is a short quest arc of narrated story cards plus a handful of questions.
3. **Quests** chain into storylines: e.g. "The House of Wisdom" — a multi-building, multi-quiz arc about the Abbasid translation movement.
4. The player reaches **Caliphate Capital** size and elects to prestige — soft-resetting the city but keeping Ilm Tree progress, and unlocking a new historical reskin (Abbasid Baghdad → Andalusian Córdoba → Ottoman Istanbul → Malian Timbuktu).
5. The player joins an **Ummah guild** and contributes to a shared Wonder, building a real social bond.

## Why the loop works

- **Short cycles** (resource tick → build → quiz) fit pick-up-and-play mobile rhythms.
- **Quiz-as-gate** makes learning the player's own initiative, not a system interrupting them.
- **No energy, no wall.** The only "wall" is the knowledge itself, and that wall breaks when you learn.
- **Long cycles** (Ilm Tree, prestige, guild wonders) give scale and social identity.
- **Content is content.** Every piece of Islamic knowledge authored for the game is a reusable unit across moment-to-moment quizzes, Ilm Tree story cards, and Discovery pop-ups — so authoring effort compounds.

## Prototype's version of the loop

The playable slice in this repository implements only the moment-to-moment loop — and only the parts within it that demonstrate the thesis:

- resources tick,
- buildings are placed,
- upgrades pop a knowledge quiz,
- correct answers advance the world.

Quests, Discovery cards, the Ilm Tree, prestige, and guilds are all documented in later files and are out of scope for this slice. See `10-phase1-vertical-slice.md`.
