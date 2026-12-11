# Quickstart: Verify Party Quiz Redesign

This guide validates the redesigned experience against [the UI contract](contracts/party-quiz-ui.md) and [the data model](data-model.md). Content evidence and question inventory are separate release checks; the UX redesign does not claim that those gates are complete.

## Prerequisites

- Node.js 24 and npm.
- A modern browser that serves the application over HTTP(S).
- A keyboard; touch testing is recommended on a phone or emulator.

Baseline before implementation: `npm test` passes all 61 tests, `npm run typecheck` passes, and `npm run build` succeeds. Vite reports an existing warning that the minified JavaScript chunk is 594 kB, above its 500 kB advisory threshold.

From the repository root:

```powershell
npm test
npm run typecheck
npm run build
npm run dev
```

Expected: tests and type checking pass and Vite serves the app. No new package installation is required for this feature.

## Viewport matrix

Verify setup, mode selection, active board, selected clue, revealed answer, review, and results at:

| Class | Viewport |
|---|---|
| Narrow phone | 320 × 640 |
| Typical phone portrait | 390 × 844 |
| Tablet portrait | 768 × 1024 |
| Shared landscape | 1280 × 720 |

At each size, verify no horizontal page overflow, no clipped essential action, readable long names and bilingual clues, and usable vertical scrolling where needed. Confirm the full-size landscape view remains efficient rather than being forced into the narrow layout.

## Setup and language

1. Open a fresh tab and verify the title and description explain the 2–10 player trivia game.
2. Enter 2, 7, and 10 players using keyboard and touch flows. Include accented, non-Latin, and long names; verify they wrap and do not overlap.
3. Verify individual play and valid team counts; name teams and begin.
4. Select English, Latvian, and Both. Both is the initial default. Inspect setup, board, answers, and dialogs; verify only the selected language(s) are visible and displayed text has correct language metadata. Flags must not be the only language cue.

## Answer, scoring, and modal flow

1. Select an unused clue and verify its solution, variants, and sources remain hidden.
2. Verify the interface instructs players to agree and say an answer. Reveal explicitly; check the answer and manual Correct/Wrong controls.
3. Return before revealing and verify no score, turn, or selected-field inconsistency.
4. Judge correct, wrong, and pass in controlled scenarios. Verify banked versus at-risk scores, wrong-answer loss/elimination, next party feedback, and card/round completion.
5. Open each answer, review, picture, and result dialog by keyboard. Confirm focus enters, remains contained, Escape behavior is safe, and focus returns. A pending judgment must not close via Escape or backdrop.
6. Verify stale/double actions do not score or advance twice.

## Session recovery and failure cases

1. Refresh on the board, selected-but-unrevealed clue, revealed answer, and between cards. Verify parties, score, turn, selected/revealed state, and language restore accurately.
2. Refresh after a correct/wrong judgment and confirm it is not applied twice.
3. With controlled test data, try malformed JSON, unsupported versions, invalid references, and inconsistent phase/card state. Confirm a clear error and a deliberate recovery choice; no partial game appears.
4. Simulate storage access and write failures. Confirm gameplay remains available in memory and a visible message states that refresh recovery is unavailable.
5. Confirm reset/new-game requires confirmation and only affects the game-owned session-storage key. Confirm unrelated keys and local storage remain unchanged.
6. Open a second/opener-created or duplicated tab if available. Confirm that sessions are independent snapshots and do not imply live cross-tab updates.

## Content confidence and release report

- Compare current counts with the content documentation; the recorded baseline is 1,117 fields and 29 picture fields.
- Report the 100-picture-question target, source/fact/translation review, per-image reuse evidence, and difficulty calibration accurately as complete or open.
- Do not add invented content or claim independent approval based only on structural validation.
- The UX redesign may ship with open content gates when those gaps remain visible and no unsupported claims/additions are included.

## First-use usability measure

If ten first-time participants are available, ask each to enter two players and reach a playable board without assistance; record whether each completes within 60 seconds. Report the observed count and times. If this participant test is not conducted, mark the 9-of-10 criterion unverified rather than treating browser automation as a substitute.

## Final validation

Run `npm test`, `npm run typecheck`, and `npm run build`. Record browser viewport and keyboard results, save/restore and failure outcomes, and any unverified participant-usability measure. Report failures clearly; a passing build does not verify content quality or image rights.

### Results observed during implementation

- Automated validation passed: 67 tests, TypeScript typecheck, and production build. Vite still reports its bundle-size advisory (607.53 kB minified JavaScript, over the 500 kB advisory threshold).
- Browser viewport checks covered setup, board, active clue, answer, and results at 320 × 640, 390 × 844, 768 × 1024, and 1280 × 720; no horizontal page overflow or clipped primary actions was observed. Long international names wrapped, the ten-player maximum was enforced, and team choices were checked.
- English, Latvian, and Both were checked, including language metadata and refresh restoration. Clue selection kept solutions hidden until reveal; manual judgment, pass, provisional scoring, and next-turn feedback were exercised. Automated game tests cover wrong-answer point loss and stale/double actions.
- Same-tab refresh restored the active phase, wall, language, and scores. Corrupt saved data produced a visible recovery choice without deleting it. A simulated `sessionStorage.setItem` denial displayed a warning while play continued in memory. Confirmed New Game removed only the game-owned key; cancellation preserved the active game.
- Answer, picture, review, result, starter, and New Game dialogs were inspected. Answer/picture/review dialogs received focus and returned focus to their trigger; keyboard traversal stayed within the answer modal, and pending judgment resisted Escape and backdrop clicks. Picture/review Escape dismissal and New Game cancellation were checked.
- A targeted 320px text-size check found no sampled body or control text below 14 CSS px. This is browser viewport emulation, not testing on physical devices or with assistive technology.
- The ten-participant first-use timing criterion was not conducted and remains **unverified**. Content-review, picture-count/reuse, source/translation, rights, and difficulty-calibration gates also remain open as documented above.
