---
description: "Task list for the party quiz redesign"
---

# Tasks: Party Quiz Redesign

**Input**: Design documents from `specs/007-party-quiz-redesign/`

**Prerequisites**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [UI contract](contracts/party-quiz-ui.md), [quickstart.md](quickstart.md)

**Tests**: Focused regression tests are required by the feature brief and plan. Add or update tests before the corresponding implementation and verify the new assertions fail before implementing them. Browser-only layout and focus requirements use the documented manual verification guide; do not add a UI framework dependency.

**Organization**: Tasks are grouped by the five user stories from the specification so each increment can be verified independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: May proceed in parallel without editing the same files or depending on incomplete tasks.
- **[Story]**: User-story traceability label; setup, foundational, and polish tasks have none.
- Every task names the file or files to change or validate.

## Phase 1: Setup

**Purpose**: Reconfirm the existing validation baseline before implementation.

- [X] T001 Run `npm test`, `npm run typecheck`, and `npm run build` from `package.json`; record observed baseline outcomes in `specs/007-party-quiz-redesign/quickstart.md`.

## Phase 2: Foundational

**Purpose**: Remove the global viewport blocker before implementing responsive user journeys.

- [X] T002 Remove the fixed minimum-size content gate and allow the arena to grow or scroll on narrow viewports in `src/ui/arena.ts` and `src/style.css`.

**Checkpoint**: No viewport size hides the whole application; user-story layout work can begin.

## Phase 3: User Story 1 - Start a game on any screen (Priority: P1)

**Goal**: Let groups understand setup, enter names without a rendered-width rejection, choose a game mode, and reach the board on phones, tablets, and shared displays.

**Independent Test**: Complete setup with 2, 7, and 10 players at 320 × 640, 390 × 844, 768 × 1024, and 1280 × 720; verify individual/team choices, touch and keyboard player addition, long international names, and no horizontal page overflow.

### Tests for User Story 1

- [X] T003 [P] [US1] Add setup regressions proving valid international names wider than 78px are accepted within the existing nonempty and character-count limits in `tests/setup.test.js`.

### Implementation for User Story 1

- [X] T004 [US1] Remove pixel-width measurement and the `NAME_WIDTH_LIMIT` check from `validName` while retaining the existing nonempty and character-count validation in `src/game/setup.ts`.
- [X] T005 [US1] Replace the generic title with a consistent trivia-game title, add bilingual 2–10-player setup guidance, remove canvas-based name measurement, and preserve keyboard and touch access to the growing player list in `src/ui/setup.ts` and `src/ui/game.ts`.
- [X] T006 [US1] Reflow player rows, avatar controls, mode choices, and team-name inputs for 320px-wide layouts; allow long names to wrap without overlap in `src/style.css`.
- [X] T007 [US1] Reflow the six-category/five-level board for narrow screens so all category choices remain readable and operable without page-level horizontal overflow in `src/ui/game.ts` and `src/style.css`.

**Checkpoint**: A group can start setup and reach the playable board at every required viewport size.

## Phase 4: User Story 2 - Play and score with confidence (Priority: P1)

**Goal**: Keep answers hidden until an explicit reveal, explain the oral-answer/manual-judgment loop, and distinguish secured points from points at risk.

**Independent Test**: Select a clue, return without reveal, reveal and judge correctly and incorrectly, pass, and complete a card; verify hidden answer data, unchanged scoring rules, clear banked/at-risk totals, and next-turn/card feedback.

### Tests for User Story 2

- [X] T008 [P] [US2] Add game-transition regressions for clue selection without reveal, explicit reveal, returning to selection, and rejecting stale or duplicate reveal/judgment actions in `tests/game.test.js`.

### Implementation for User Story 2

- [X] T009 [US2] Add the phase values “`wall`, `select`, `selected`, `revealed`, `summary`, or `finished`” and explicit reveal/return-to-selection actions with revision-checked transitions, preserving scoring, pass, elimination, and three-round rules in `src/game/types.ts` and `src/game/game.ts`.
- [X] T010 [US2] Render selected clues without solutions, variants, or sources; provide the bilingual “agree and say your answer” instruction, explicit reveal, and safe return actions in `src/ui/game.ts`.
- [X] T011 [US2] Show banked and at-risk scores separately, explain Correct/Wrong/Pass consequences, and announce who answered, the outcome, next party, and card/round completion accessibly in `src/ui/game.ts`.
- [X] T012 [US2] Make the ten-field question view, scoring summary, and controls usable at narrow widths with readable text and no horizontal page overflow in `src/style.css`.

**Checkpoint**: A group can complete the answer loop without accidental answer exposure or ambiguous provisional scoring.

## Phase 5: User Story 3 - Resume an interrupted game (Priority: P1)

**Goal**: Restore the exact game after a same-tab refresh, surface storage and restore failures, and confirm before replacing an active game.

**Independent Test**: Refresh on the board, selected clue, revealed answer, and between cards; compare parties, scores, language, phase, selected wall, and turn. Verify invalid or unsupported data presents an explicit recovery choice, storage failures leave in-memory play available with a warning, and confirmed New Game touches only the game-owned session key.

### Tests for User Story 3

- [X] T013 [P] [US3] Add session round-trip tests for the game, exact selected 30-card wall, language preference, selected/revealed phases, malformed or unsupported data, inconsistent references, and read/write failures in `tests/persistence.test.js`.

### Implementation for User Story 3

- [X] T014 [US3] Add a versioned session envelope containing validated game state, the exact selected wall, and language; enforce the data-model constraints “2–10 uniquely identified individuals or teams with nonempty names, nonnegative banked scores, and unique in-game colors,” “exactly 30 distinct selected card IDs,” “ten unique field IDs,” “null in `select` and `summary`; one unused field in `selected` and `revealed`,” and “`en`, `lv`, or `both`; defaults to `both`,” plus the `wall`, `select`, `selected`, `revealed`, `summary`, and `finished` phase values in `src/game/storage.ts`.
- [X] T015 [US3] Restore the validated session at startup without drawing a new random wall or showing a new-game starter announcement; show an explicit error and recovery choice for invalid or incompatible saved data in `src/main.ts`.
- [X] T016 [US3] Save the initial session and each accepted game transition; surface storage access/write failures while allowing the in-memory game to continue in `src/main.ts` and `src/ui/game.ts`.
- [X] T017 [US3] Add a New Game action with an accessible confirmation flow while a game is active; clear or replace only the game-owned session entry after confirmation in `src/main.ts` and `src/ui/game.ts`.

**Checkpoint**: Refresh resumes the exact valid game, while failures and deliberate resets are visible and non-destructive to unrelated browser data.

## Phase 6: User Story 4 - Use the game accessibly in either language (Priority: P1)

**Goal**: Offer English, Latvian, or Both consistently and make all dialogs and controls usable by keyboard, touch, and assistive technology.

**Independent Test**: Complete setup, card selection, reveal, review, and results in all three language modes. Navigate every dialog with keyboard only and verify focus entry, trapping, safe Escape behavior, and focus return.

### Tests for User Story 4

- [X] T018 [US4] Add tests for English, Latvian, and Both language values, defaulting to Both, and restoring a saved preference in `tests/persistence.test.js`.

### Implementation for User Story 4

- [X] T019 [US4] Add language selection to setup and active gameplay, apply the selected language consistently, and retain correct `lang` metadata while keeping flags decorative in `src/main.ts`, `src/ui/setup.ts`, `src/ui/game.ts`, and `src/ui/text.ts`.
- [X] T020 [US4] Create a reusable modal helper that applies dialog semantics, inerts background content, moves and contains focus, returns focus, and allows safe opt-in Escape dismissal in `src/ui/dialog.ts`.
- [X] T021 [US4] Apply the modal helper consistently to answer, review, picture, starter, result, and new-game confirmation dialogs; prevent Escape or backdrop dismissal while judgment is pending in `src/ui/game.ts`.
- [X] T022 [US4] Ensure language controls, focus indicators, touch targets, text contrast, and dialogs remain readable and operable at 320px and larger without reducing body text below 14px in `src/style.css`.

**Checkpoint**: Language choice applies throughout the game and every modal interaction has consistent accessible focus behavior.

## Phase 7: User Story 5 - Understand content confidence (Priority: P2)

**Goal**: Keep current counts, incomplete content reviews, and image-rights/difficulty gates transparent without blocking the independently approved UX release.

**Independent Test**: Compare player-facing and contributor documentation with the current catalog and review record; verify counts and open gates are accurately stated and no new content or approval claims are invented.

### Documentation for User Story 5

- [X] T023 [P] [US5] Update `README.md` with responsive use, language selection, same-tab refresh recovery, New Game behavior, and the separation between UX release and unmet content gates.
- [X] T024 [P] [US5] Update `docs/content-review.md` with the verified 1,117-field/29-picture-field baseline, incomplete review areas, unmet 100-picture target, and explicit content/reuse evidence gates without adding unsupported approval claims.

**Checkpoint**: The product can ship UX improvements without implying incomplete content review is complete.

## Phase 8: Polish & Cross-Cutting Verification

**Purpose**: Validate the integrated experience and document observed outcomes.

- [X] T025 Run `npm test`, `npm run typecheck`, and `npm run build` from `package.json`; resolve regressions caused by the redesign.
- [X] T026 Execute the viewport, answer-flow, keyboard, storage-failure, and refresh scenarios in `specs/007-party-quiz-redesign/quickstart.md`; when participants are available, time the first-use task with ten people and record results, otherwise mark that measure unverified in the same file.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Establishes the test/typecheck/build baseline.
- **Foundational (Phase 2)**: Depends on the baseline and removes the viewport gate; blocks responsive user-story implementation.
- **User Stories (Phases 3–7)**: Depend on the foundational viewport change.
- **Polish (Phase 8)**: Depends on all selected stories.

### User Story Dependencies

- **US1 (P1)**: Starts after Phase 2. Establishes responsive setup and board; later stories reuse those responsive surfaces.
- **US2 (P1)**: Starts after Phase 2; implement after US1 to avoid simultaneous edits to `src/ui/game.ts` and `src/style.css`. Its selected/revealed phases are prerequisites for persistence coverage in US3.
- **US3 (P1)**: Depends on US2's final phase model. Requires the selected-wall snapshot so a refresh cannot pair progress with a newly randomized wall.
- **US4 (P1)**: Depends on the session envelope from US3 for language restoration and follows US1–US3 because its UI and CSS changes touch their shared files.
- **US5 (P2)**: Documentation-only and independent of the runtime changes; it may proceed in parallel with implementation if documentation files are not concurrently edited elsewhere.

### Parallel Opportunities

- T003, T008, and T013 modify different test files and may be prepared independently before their respective implementations.
- T023 and T024 update separate documentation files and can proceed in parallel.
- Avoid parallel edits to `src/ui/game.ts`, `src/ui/setup.ts`, `src/ui/text.ts`, `src/game/storage.ts`, and `src/style.css` across stories; their integration dependencies are intentional.

## Parallel Example: Independent Regression Tests

```text
Task: T003 setup-name regression in tests/setup.test.js
Task: T008 reveal-transition regression in tests/game.test.js
Task: T013 session-envelope regression in tests/persistence.test.js
```

## Implementation Strategy

### MVP First (User Story 1)

1. Complete baseline and foundational viewport-gate tasks.
2. Complete US1 setup and board responsiveness.
3. Verify reaching a playable board at each viewport and entering valid international names.
4. Continue to US2 before describing the redesign as a complete playable experience.

### Incremental Delivery

1. Deliver responsive onboarding and board (US1).
2. Add explicit answer reveal and understandable scoring (US2).
3. Add validated same-tab recovery and confirmed reset (US3).
4. Complete language choice and accessible dialogs (US4).
5. Update content confidence documentation independently (US5).
6. Run integrated build, automated tests, and browser validation.

### Notes

- All 26 tasks are complete and marked `[X]`.
- `[P]` marks only tasks that can proceed without overlapping files or prerequisites.
- Tests precede implementation within each story; verify new tests fail before the corresponding fix.
- Do not add a dependency, server, question content, or image-rights evidence to satisfy an unrelated gate.
