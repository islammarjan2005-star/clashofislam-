# 02 — Knowledge System

The knowledge system is the heart of the game. Everything else orbits it. This document covers the five Ilm branches, quiz design, authoring rules, the non-skippable-by-money red line, and the scholarly-review pipeline.

## The five Ilm branches

All educational content in the game falls into exactly one of five branches:

1. **Aqeedah** — belief and theology. Tawheed, the pillars of faith, the 99 names of Allah, the major prophets.
2. **Quran & Sunnah** — scripture and the Prophet's sayings. Ayahs in context, hadith, basic tajweed concepts, memorisation challenges.
3. **Seerah** — the life of the Prophet ﷺ and the Companions, the Rashidun caliphate, key events and dates.
4. **Golden Age Science** — the polymaths: Al-Khwarizmi, Al-Biruni, Ibn Sina, Ibn al-Haytham, Al-Razi. Mathematics, medicine, optics, astronomy, geography.
5. **Fiqh & Akhlaq** — ethics, manners, practical rulings presented accessibly. Intention, honesty, hospitality, the rights of neighbours, how prayer is performed, what breaks a fast. Where the madhahib differ in detail, the plurality is noted rather than one school presented as the answer.

Each building kind in the city is associated with one primary branch, which biases (but does not monopolise) the questions drawn on its upgrade quizzes.

## Question schema

```ts
interface Question {
  id: string;                // stable, e.g. "aq-001"
  branch: IlmBranch;
  difficulty: 1 | 2 | 3;     // 1=foundational, 2=moderate, 3=advanced
  prompt: string;            // the question text, <= 140 chars where possible
  choices: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;       // shown on both wrong AND correct to reinforce
  sources?: string[];        // Quran references, hadith IDs, scholarly sources
  tags?: string[];           // for future Ilm Tree clustering
}
```

Every shipped question **must** have real, citable sources. The `sources` array is optional in the prototype seed bank but mandatory before any public release.

## Difficulty tiers

- **Tier 1 (foundational)** — the Five Pillars, basic ayahs well-known to most Muslim children, names of the first four caliphs, the most famous Golden Age scientists. A child who attends Muslim school should succeed on most of these.
- **Tier 2 (moderate)** — context of major events, specific Quranic stories in detail, the differences between the madhahib named honestly, second-tier Golden Age figures.
- **Tier 3 (advanced)** — requires active engagement with longer texts, more specialised history, detailed scientific content.

A player's level-1 building draws tier-1 questions; as buildings level up, the tier of question drawn can rise. This is the scaling lever: better buildings demand more sophisticated learning.

## Quiz flow

1. Player triggers an upgrade.
2. `pickQuestion(state, branch)` selects a question, preferring the building's branch, filtering out questions too advanced for the player's current Ilm Tree depth in that branch, and avoiding recent repeats.
3. Modal shows prompt + 4 choices.
4. Player selects an answer.
5. **Correct:** success state, explanation is shown as *reinforcement* (not just a scold on wrong), building levels up.
6. **Wrong:** explanation shown calmly and fully; a new question is drawn. No resource cost, no timer penalty, no shame. The only cost is the time to read.

## Authoring rules

These are hard rules for anyone writing questions for the game.

1. **Source everything.** Quran references use `surah:ayah`. Hadith references cite collection + number where possible. Historical questions cite at least one primary- or well-respected-secondary source.
2. **Prefer the uncontested.** Early in the game, avoid questions whose answer depends on the madhhab. For foundational tier, stay with what Sunni and Shia scholarship overwhelmingly agree on; the game is for the whole Ummah.
3. **Plurality over picking sides.** Where difference of opinion is genuine and well-known (e.g. wudu details between Sunni and Shia, specific fiqh rulings between Hanafi / Shafi'i / Maliki / Hanbali), the question either avoids that angle or explicitly acknowledges the plurality in the prompt or explanation.
4. **Name names carefully.** Some scholars are politically contested in modern contexts; prefer classical figures whose standing is broadly accepted.
5. **Plain language.** The prototype target reading age is 12. Avoid Arabic technical terms without glossing them in the prompt.
6. **Positive framing.** Never use ridicule. Never use "gotcha" questions. A wrong answer should leave the player feeling "I learned something," not "I got caught out."
7. **No trivia-for-trivia's-sake.** Every question should teach something the player can plausibly carry into their real life — an ayah, a story, a figure, a principle.
8. **Never imply ijtihad authority.** The game does not issue fatwas. Where a question's answer touches practical practice, the explanation ends with "consult a qualified scholar for your specific situation" or similar.
9. **Respect the names.** Prophet Muhammad always receives ﷺ in shipped copy. Allah is never rendered "G-d" or similar.
10. **Review before ship.** Every question passes the review pipeline below.

## The red line: knowledge is not for sale

The following is a permanent, architectural commitment:

> **No question can ever be skipped by any amount of money, gems, watch-ads, or any monetisation mechanic, ever.**

This is not a marketing claim. It is a design constraint enforced in code: the quiz modal has no "skip" button, no premium-currency exit, no "ask a scholar" microtransaction. If a player is stuck, they read the explanation and try again. Full stop.

The reason this is non-negotiable is that it is the thing the game is _for_. A game that lets rich children skip the learning is no longer the game — it is a skin over pay-to-progress. This rule survives every future product decision.

## Scholarly-review pipeline (pre-release)

Before any public release (alpha, beta, or production), every shipped question passes through:

1. **Authoring.** A content writer drafts the question with source citations.
2. **Technical review.** A second writer checks format, sources, plain-language quality.
3. **Scholarly review.** An independent panel of at least two qualified scholars (one Sunni, one Shia minimum; more ideally) reviews the item for accuracy, fairness, and neutrality where plurality exists.
4. **Pluralism audit.** A named reviewer checks that across each tier, no single madhhab or tradition is implicitly privileged.
5. **Sign-off.** The item is added to the shipped question pool with a locked hash; modifications require re-review.

The seed question bank in `src/data/questions.json` in this repository is a **prototype only**. It is intentionally limited to foundational, uncontested items (Five Pillars, famous scientists, basic Seerah), and it must not be treated as production content. The repository includes it so the prototype is playable.

## Fail-safe behaviour

When the question pool for a branch is exhausted or unavailable:

- The quiz modal falls back to a generic branch-agnostic question.
- If that pool is also exhausted, the upgrade is granted with a message: "Your mentors have no more to teach you on this subject — for now."

This ensures the knowledge-gate never becomes a soft-lock on gameplay due to content limits.
