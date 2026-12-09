# Quickstart: Validate the Unified Catalog

This is a future acceptance guide, not a claim that implementation, review or the 1,500-question target is complete. Use Node.js 24, the existing dependencies and an isolated browser origin; do not clear personal browser data.

Baseline before feature 005 implementation (2026-12-09): `npm test` passed all 42 tests; `npm run build` passed (TypeScript and Vite). Existing worktree changes and browser storage were preserved.

Staging validation (2026-12-09): `npm test` passed all 50 tests and `npm run build` passed. The migration accounts for 557 legacy field IDs and 23 reused references, all still drafts. These results do not validate new release content, random category selection, independent review or browser layout. The existing game remains on its legacy content until the new catalog is eligible.

Later on 2026-12-09 the user removed the mandatory review gate. The running game now draws six categories from `bank.json`, which contains 807 fields in 10 categories; this supersedes the staging-only runtime statement above. The 1,500/15 target and exhaustive content and layout verification remain open.

Current validation: 54 tests and the production build passed. At 1280 × 720, a browser check rendered each of the 20 category/level positions for the four new categories without detected ring or page overflow. A Digital life answer dialog, its source link and correct-answer scoring were also exercised. This is not an exhaustive check of every answer dialog or all alternative cards.

```powershell
npm test
npm run build
npm run dev
```

1. **Migration audit**: Compare original and imported data with the unified catalog. Account for all 557 prior unique IDs, all 23 filler references, variants, bilingual values and sources. Inspect merge/exclusion decisions and verify IDs stay stable after reordering.
2. **Approval and source review**: For every approved field inspect actual specific sources, claim, answer/variants, optional fact/truth, English/Latvian meaning, readable phrasing, suitability for ages 13–18, duplicate decisions and reuse basis. Verify review evidence is bound to the current content. Invalidate or quarantine unverified, edited, expired or contested records; document outstanding IDs.
3. **Measure release inventory**: Count ≥15 eligible categories and ≥1,500 distinct approved fields. For every eligible category independently count five different concepts, ≥20 distinct approved fields per concept, ≥20 teen-relevant approved fields per category and ≥2 disjoint complete ten-field candidate cards at each position. Count a reused field only once.
4. **Deterministic selection**: With controlled random sources test every eligible category and candidate can be selected. Verify no mutation of the catalog, and exact replay for the same seed. For at least 100 seeds validate 6 distinct categories, 30 cards, 300 unique compatible fields and five conceptually distinct levels per category. Check all candidate pairs and canonical duplicate keys, not only sampled walls.
5. **Failure and freshness**: Test a missing translation, invalid or irrelevant source, changed reviewed answer, unapproved field, duplicate/inverse question, duplicate field, insufficient disjoint cards, expired date and invalid random value. Confirm contributor diagnostics and exclusion; fewer than six eligible categories is a visible bilingual error without fabricated fallback. Six to fourteen categories do not pass release audit.
6. **End-to-end play**: Start fresh individual and team games; check randomly drawn category labels, ten-field cards, answer variants/sources, correct/wrong/pass, scores, next turns, three rounds and rematch. Instrument storage calls on an isolated origin and verify old valid and invalid saved values remain byte-for-byte unchanged. Disable network after assets load and verify play; source links are opened only deliberately.
7. **Layout and accessibility**: For every released card and each of its ten answer dialogs measure actual text and element bounds, intersections, scroll dimensions and computed font size, including ten parties and the longest category names at 1280 × 720. Check larger windows, resize/notice, keyboard focus, touch, fullscreen and reduced motion. Do not count automated source/URL tests as visual or factual review.
8. **Report**: Update the content-review documentation with exact totals, per-category/concept and teen counts, review provenance and unresolved fields. Record test/build and browser results; if any release gate is missing, report the feature as incomplete rather than approving it.

See [catalog and selection contract](contracts/catalog-and-game.md) and [data model](data-model.md).
