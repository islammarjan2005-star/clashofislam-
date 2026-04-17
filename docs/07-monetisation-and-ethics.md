# 07 — Monetisation and Ethics

The honest truth: monetising a children's game that touches a religious tradition is a minefield. This document exists so the decisions are permanent, not quarterly.

## Hard red lines (never cross)

1. **No pay-to-skip knowledge.** No question, no Ilm Tree node, no quiz, no scholarly requirement is bypassable for money, gems, premium currency, watch-ads, or any other mechanism. This is the game's entire thesis. Cross this line and the game is no longer what it is.
2. **No loot boxes.** Not for cosmetics. Not for buildings. Not for anything. We do not train children in gambling.
3. **No energy / stamina walls.** There is no "you have run out of energy, wait 4 hours or pay 50 gems." The only wall is knowledge, and knowledge breaks when the player learns.
4. **No fear-of-missing-out manipulation.** No 24-hour-only legendary bundles. No timed "once in a lifetime" store events. If something is valuable, it is always available.
5. **No dark patterns.** No hidden unsubscribe flows. No pre-checked upsells. No confusing currency tiers that hide real-money cost. Prices in real currency, always.
6. **No pay-to-buff leaderboards.** The Ilm Score leaderboard is earned, and the only earning path is doing the learning.
7. **No data sale to third parties.** Children's data especially. Even if regulation allowed it somewhere, we do not.

## What we sell

1. **Cosmetic skins.** Building skins, character outfits, city decorations, minaret ornaments, courtyard tilework. All purely visual. A rose-glass mosque does not produce more scrolls than a plain one.
2. **Time skips.** You can wait 4 real hours for a building's passive production to accumulate, or you can spend a small amount of gems to skip the wait. **Knowledge gates are never skippable.** A time skip on production is not a time skip on learning.
3. **The Supporter tier.** A modest monthly subscription (£2.99–£4.99 at launch):
   - A cosmetic supporter frame and city banner.
   - Doubled passive resource generation.
   - Removes all ads.
   - **Zero gameplay advantage on the knowledge side.** A Supporter and a free player clear the same Ilm Tree; a Supporter just has a prettier city while doing it.
4. **Founders pack.** A one-time launch bundle of cosmetics and a permanent supporter frame. Again, purely visual.

## Advertising

- **Free tier:** short video ads only at specific break points — after claiming a daily reward, after returning from a long away-from-game period. Maximum one ad per session. Never during quizzes. Never during story cards. Never during prayer-time ambient moments.
- **Supporter tier:** no ads.
- **Advertiser vetting:** no gambling, no alcohol, no content inappropriate for Muslim audiences, no predatory mobile games. Yes, this costs us ad revenue. We do it anyway.

## Pricing ethics

- **Price in real currency, never in tokens.** The gem display always also shows the real-money equivalent.
- **No minimum gem purchase tricks.** A 99p item costs exactly 99p, not "135 gems from the 150-gem bundle so you'll have 15 gems left over."
- **Refund on request.** For purchases made by minors without guardian consent, we refund without friction. The reputational cost of refusing a refund is infinite; the revenue cost of granting one is finite.

## Content monetisation

Educational content — all questions, all story cards, all Ilm Tree nodes — is **free to every player forever**, regardless of subscription tier. The subscription buys a nicer aesthetic experience. It does not buy more of the teaching.

This is non-negotiable, and it is a market differentiator. A child from a low-income home has identical access to the knowledge as a child whose parents pay £4.99 a month.

## Routes to scale (commercial honesty)

Monetising the individual consumer via a £2.99 subscription is a slow business. The realistic paths to real revenue are:

1. **Muslim household distribution.** Organic word-of-mouth within the community through mosques, community WhatsApp networks, parents' groups, and faith-based social media.
2. **Islamic school licensing.** Sell institutional licences with dashboards for teachers to assign Ilm Tree nodes as homework, track class progress, and align to curriculum. This is likely the largest single revenue line.
3. **Mosque youth-programme partnerships.** Offer Friday-school and youth-group leaders a managed tier with shared guilds and curated content.
4. **Sponsored content (narrow).** Hospitals, observatories, or libraries in the real world (e.g. a national Islamic library) can sponsor a branded Discovery Card or Ilm Tree arc, clearly marked as sponsored, vetted by the same scholarly review pipeline, and always opt-out-able.

Revenue projections should never be treated as licences to compromise the red lines above. If Ummah Rising can't be profitable inside these constraints, it should not ship.

## Accountability

- Publish an annual **Ethics Report** with revenue breakdown by source, ad categories accepted and rejected, refund rates, and moderation statistics.
- Maintain a public **Scholarly Advisory Board** page listing the scholars who review content.
- Provide a **guardian dashboard** that shows a parent what their child has been playing, spending, and learning.

## Not in the prototype

The prototype is 100% free, has no monetisation, no ads, no subscriptions, no gem store, no accounts. It exists to prove the game's mechanical thesis. Monetisation design lands in Phase 3 onwards (`09-roadmap-and-phases.md`).

The architectural implication for the prototype is simply that no hooks for monetisation are wired into the quiz flow. There is no `skipQuestion()` function anywhere. There never will be.
