# Quickstart: Verify Picture Clues

These are implementation-phase checks. Picture clues now appear in four existing categories: 19 enhanced existing questions and ten new animal questions. The 100-new-question target remains unmet, and no separate picture category is planned.

## Baseline recorded 2026-12-09

- `npm test`: 56 passed; `npm run build`: passed with an existing Vite chunk-size warning.
- Catalog: 16 categories, 80 concepts, 113 cards and 1,107 fields. Eleven category positions have alternatives; all existing fields currently have null duplicate keys, so semantic duplicate comparison cannot rely on keys alone.

## Partial browser verification on 2026-12-09

- At 1280 × 720, a controlled ten-picture fixture had no measured field overflow. The Godesburg image loaded at 500 × 375, preview did not reveal its answer, credits named its creator and licence, Escape restored focus, and correct judgment and review worked.
- Blocking the actual image request displayed the bilingual unavailable status, left its text clue selectable, and allowed a wrong judgment without awarding points. The existing suite covers three-round progression; a full three-round picture-game browser playthrough remains outstanding.
- The planned 100 new fields, full semantic duplicate audit and production-subpath check remain outstanding.
- Partial implementation validation: 60 tests passed, TypeScript checking passed and the production build passed with the existing Vite chunk-size warning.

## Integrated-card verification on 2026-12-09

- The catalog now contains 1,117 fields, including 29 pictured fields across four existing categories. Ten are newly authored animal questions; 90 new picture questions and the remaining planned visual topics are still outstanding. The 29 bundled files total approximately 2.3 MB.
- At 1280 × 720, a randomly drawn new animal card loaded all ten actual images. Its buttons had no measured overflow; preview showed a spoiler warning, credits and licence links, and Escape returned focus to the preview button.
- Blocking an actual image displayed the bilingual unavailable status while the question remained answerable. Correct judgment added a point and review retained the answer and credits. A subsequent loaded-to-failed-to-loaded image transition also displayed and cleared the status correctly.
- The current tests, TypeScript check and build pass; the build retains the existing Vite chunk-size warning. The three-round browser playthrough and production-subpath check remain open.

## Prerequisites and setup

Use the existing project prerequisites: Node.js 24, npm and a desktop browser at 1280 × 720 or larger. From the repository root, install dependencies with `npm ci` only if they are missing, then run:

```powershell
npm test
npm run typecheck
npm run build
npm run dev
```

Open the address printed by Vite. Build and tests must finish successfully; asset payload warnings or regressions should be reported rather than silently ignored.

## Content and rights audit

1. Count unique *new*, playable picture fields in the authoritative catalog: at least 100 overall, at least 20 each for people, country-specific road signs, buildings, paintings and animals. Confirm compatible alternatives preserve existing cards, without creating a picture category.
2. Check each local file exists and decodes, corresponds to its catalog entry, and has documented per-file source, creator, permission/public-domain basis, licence terms, required credit and modifications. Inspect actual evidence, not just metadata syntax.
3. Inspect bilingual clue and solution pairs, accepted variants, jurisdiction on every sign and factual sources; compare new fields against existing questions for repeated underlying facts. Verify each fallback clue is answerable without seeing the image and does not state the solution.
4. Report actual audit counts and gaps. Do not label draft factual content independently approved or ship an asset whose permissions are unresolved.

## Game and browser checks

1. Start a game and reach the picture-bearing cards in their existing categories through controlled selection or repeated draws; do not assume one appears in every game. At 1280 × 720 inspect all ten fields, long bilingual hints and image detail for readability, overlap and usable controls.
2. Open and close a picture preview with mouse and keyboard; confirm it enlarges the clue, does not disclose the answer or change the turn, and restores focus. Select the field, judge it correct/wrong and reopen it for review; verify the same picture, sources and credits.
3. Open image credits before revealing an answer and verify the spoiler warning and licence-required attribution. Check answer and review views provide full credits without needing network access; external links open only after player action.
4. Simulate a missing image, for example by blocking that asset request in browser developer tools. Confirm a visible and accessible bilingual failure status, a meaningful text clue and unchanged selection and scoring. Restore normal loading afterwards.
5. Exercise a text-only card, random category selection, multiple rounds and rematch. Confirm no game is saved and that existing behavior remains intact.
6. Serve the production output at a nested project path and check that picture files load there, not only at the server root. Inspect browser network and console for broken asset URLs.

See [data-model.md](data-model.md) and [picture-clues.md](contracts/picture-clues.md) for validation boundaries and expected behavior.
