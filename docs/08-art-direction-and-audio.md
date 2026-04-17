# 08 — Art Direction and Audio

The game's visual and sonic identity is a love letter to Islamic civilisation, not a textbook with a skin. This document captures the intended direction; no assets are shipped in the Phase 1 prototype, which uses placeholder colour blocks.

## Reference points

- **Alto's Odyssey** — warm desert palette, evocative minimalism, the use of colour to mark time of day.
- **Monument Valley** — architectural reverence, geometric clarity, content-rich but never cluttered.
- **Old Islamic manuscript illustration** — Persian miniatures, Mamluk book arts, Ottoman Nakkaşhane pattern work. The line quality, the gold leaf, the attention to geometric detail.
- **Contemporary Muslim illustrators** — living artists doing new work in this tradition, commissioned where possible.

What we are **not** referencing: Orientalist fantasy. We are not painting Aladdin's Agrabah. We are depicting a civilisation.

## Visual principles

1. **Hand-painted feel.** Even when created digitally, surfaces carry a painterly warmth. Solid colour fills with soft gradient noise; no chrome, no AAA PBR, no plastic.
2. **Geometric detail over ornamental excess.** Islamic visual tradition is geometric — stars, tessellations, knotwork. The game's UI and architectural ornament references this, always precisely, never as "vaguely Middle Eastern."
3. **Calligraphy as graphic element.** Where Arabic text is rendered, it is rendered correctly, beautifully, and never as dummy squiggles. If we do not have a real calligrapher, we do not render calligraphy.
4. **Dusk is the signature.** The game's "golden hour" — city lights just coming on, minarets silhouetted against a peach sky — is its signature shot. Loading screens, promotional art, and the title card all lean on this.
5. **Joyful, not stern.** The game smiles. Markets are bright. Children run in courtyards. The aesthetic is celebratory, not austere.

## Palette

Different Caliphate Capitals (see `05-prestige-caliphate-capitals.md`) have distinct palettes. The shared base palette for UI chrome is:

- **Sandstone** (`#E8C79A`) — primary warm background.
- **Date brown** (`#7A4E2B`) — grounded accent.
- **Minaret indigo** (`#2A3A6B`) — dusk sky, modals, depth.
- **Gilded gold** (`#C9A046`) — rare accents: calligraphy, high-tier rewards.
- **Olive green** (`#6B8E4E`) — gardens, success states.
- **Parchment cream** (`#F4ECD8`) — text surfaces, story cards.

Red is used sparingly — only for genuine warnings (not to mark "enemy" or "bad" states). Loud saturated colours are held in reserve for genuine celebratory moments (completing an Ilm Tree branch).

## Typography

- **UI headers:** a humanist serif with warm proportions, something like Libre Caslon Display.
- **UI body:** a clean sans-serif optimised for reading on small screens.
- **Story cards:** parchment cream background, slightly larger body text, with drop-cap for the opening paragraph.
- **Arabic text:** a trusted traditional Arabic typeface (Amiri or similar) when available; never a decorative-only font used for body text.

## Iconography

Small, flat, monochrome icons tinted to context. Resource icons (📜 🟡 🟫 🌴) have hand-drawn variants at scale. Each Ilm branch has a unique medallion design that appears as a tag on questions and Ilm Tree nodes.

## Audio direction

### Music

A warm, sparse ambient score. Oud, ney (reed flute), qanun (zither), hand percussion, occasional string pads. Never overbearing. Inspired by the quiet emotional palette of *Journey* and *Breath of the Wild*. Different capitals have different regional instrument palettes (Andalusian-flavoured Spanish guitar, Ottoman ney, Malian kora).

### Sound effects

Soft, tactile UI sounds. Placing a building should feel like setting down a carved wooden block. Resource tick is a faint, almost subliminal chime. No harsh dings, no casino sounds.

### The adhan (call to prayer)

At in-game dawn (in the simulated day cycle), a short, beautiful adhan plays softly. This is:

- **Optional.** The player can turn it off. It respects a quiet "meditate" mode too.
- **Unobtrusive.** It is ambient, not interrupting. It does not pause gameplay.
- **Authentic.** Commissioned from a qualified reciter. Not AI-generated, not a library stock sample.
- **Off by default for institutional licenses** (some school settings require silence); the school admin toggles it on or off.

Non-Muslim players have found the adhan-at-dawn moment remarkably affecting in early playtests. It is one of the game's signature experiences.

### Voice narration

Ilm Tree story cards are optionally narrated in a warm, natural voice (not robotic, not over-produced). Multi-lingual narration (English, Arabic, Urdu, Turkish, French, Bahasa) is a Phase 2+ localisation deliverable. Each narrator is credited.

## Accessibility

- **Text scaling.** UI scales cleanly from 0.8× to 1.4× text size.
- **High-contrast mode.** An alternate colour scheme preserves visual hierarchy while improving contrast for low-vision players.
- **Colourblind-safe icons.** Resource icons and state indicators are distinguishable by shape, not just colour.
- **Optional voice-over for all reading.** Every Ilm Tree story card and quiz prompt can be narrated on demand, not just at the designer's option.
- **Motor-accessibility.** No reflex-based gameplay. No timed quizzes. The player always has as long as they need.

## Not in the prototype

The Phase 1 prototype uses simple coloured isometric diamonds with text labels. No art, no audio, no fonts loaded beyond the browser default. This is deliberate — the prototype's job is to prove the mechanical thesis, and art adds cost without adding proof. Art production starts in Phase 2 once the mechanic is validated.

The architectural implication for the prototype is minor: the renderer draws buildings with a `BuildingDef.color` field so swapping to textured sprites later is a single rendering change, not a schema change.
