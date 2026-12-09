# Contract: Picture Questions and Game Interaction

## Catalog and selection

- Text-only fields remain valid and behave exactly as before. Image fields include both localized descriptions, a safe local asset reference and complete per-file rights/provenance information; factual answer sources remain distinct.
- At least 100 new playable picture fields span five distinct visual topics, at least 20 per topic. Place them in existing categories, preserving existing cards and using disjoint ten-field alternatives where needed. New and existing fields must not repeat the same underlying question within a selected wall.
- A valid randomly selected wall continues to contain six different eligible categories, five levels and 30 complete cards with ten distinct fields each. Images and provenance survive selection unchanged. No particular category is guaranteed in each game, and no game history is saved.
- Invalid picture metadata fails with actionable diagnostics; a missing or unverified rights basis cannot become playable or distributable by setting a factual draft state.

## Game experience

- For every unjudged image field, show a recognisable image, bilingual hint, accessible non-spoiling descriptions and separate preview/select controls. Preview preserves all game state and is closable by keyboard, returning focus to its trigger.
- Selecting an image field uses the same answer dialog and correct/wrong actions as text questions. The image, answer, variants and factual sources remain associated through judgment and review.
- Provide rights-required attribution at the required point of use. Full provenance is reachable before reveal through a control warning if opening it can disclose an answer, and is also available on answer/review. Neither unsolicited credits nor image labels expose the answer before the player chooses to reveal it.
- If an image is unavailable, show an explicit bilingual visual and assistive-technology status, retain an answerable bilingual text clue and leave selection, judgment and review usable. No fabricated answer, automatic scoring or unrelated replacement image.
- At the supported 1280 × 720 landscape size, ten image fields, text and controls remain recognisable and operable without clipping or overlap. Existing scores, turns, rounds, fullscreen and no-save behavior stay intact.

## Asset and review boundaries

- Bundled assets must load on the development server and in the production build when the app is hosted under a project subpath. External credit and factual links open only on player action.
- Contributor documentation identifies per-image creator, source, applicable licence/basis, conditions, modifications and verification evidence. Validate actual files and their licences, not merely URLs. Image metadata changes or replacement invalidate relevant evidence.
- Individual factual drafts may remain playable without independent approval as in the current catalog; valid image reuse rights are still required. Automated tests cannot establish legal permission, non-spoiling quality or factual correctness.
