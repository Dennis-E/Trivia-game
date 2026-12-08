# Tasks: Quizrunde

**Input**: [spec.md](spec.md), [plan.md](plan.md), [data-model.md](data-model.md), [UI contract](contracts/ui.md)

## Phase 1: Setup

- [X] T001 Create the TypeScript/Vite project and test scripts in `package.json`, `tsconfig.json`, `vite.config.ts` and `index.html`.
- [X] T002 Configure static project-subpath build and GitLab Pages publication in `vite.config.ts` and `.gitlab-ci.yml`.

## Phase 2: Foundation

- [X] T003 Define versioned game, party, card and localized content types in `src/game/types.ts` and `src/content/types.ts`.
- [X] T004 Implement explicit persistence error handling and state validation in `src/game/storage.ts`.

## Phase 3: User Story 1 - Vertical slice (P1)

**Independent test**: Create players, choose a card, play and settle it in each mode, then choose the next card.

- [X] T005 [US1] Complete setup, balancing and fixed-order tests for 2–10 players in `tests/setup.test.js` and `tests/game.test.js`.
- [X] T006 [US1] Complete player setup, valid team counts, balanced shuffle and party order in `src/game/setup.ts`.
- [X] T007 [US1] Implement setup and mode-selection screens in `src/ui/setup.ts`.
- [X] T008 [US1] Test the core card transitions, both answer modes and settlement using a small fixture in `tests/game.test.js`.
- [X] T009 [US1] Complete the core card transitions needed for both answer modes and settlement in `src/game/game.ts`.
- [X] T010 [US1] After T008 and T009 pass, connect setup, wall, card and next choice into a vertical slice in `src/main.ts` and `src/ui/`.

## Phase 4: User Story 2 - Rules and wall (P1)

**Independent test**: Run acceptance cases A–F and I using both modes and the tenth-field edge case.

- [ ] T011 [US2] Complete rule-level acceptance tests for A–F and I in `tests/game.test.js`, and cover case B with mouse, keyboard and reload in the browser checks in `specs/001-family-quiz/quickstart.md`.
- [X] T012 [US2] Complete the six-by-five wall, fixed order, scores, final result and accessible card actions in `src/game/game.ts` and `src/ui/`.

## Phase 5: User Story 3 - Two languages (P1)

**Independent test**: Play all phases with EN and LV visible simultaneously without switching languages.

- [X] T013 [US3] Add completeness and structural validation tests for 30 positions, 300 fields and source references in `tests/content.test.js`.
- [X] T014 [US3] Create 30 original cards with ten distinct EN/LV fields and supporting source links for every field in `src/content/`.
- [ ] T015 [US3] Verify and document each field's facts, source relevance and reachability, and English/Latvian meaning and readability in `src/content/` and `docs/content-review.md`.
- [X] T016 [US3] Add stable-ID content validation, answer variants and required source references in `src/content/validate.ts`.
- [X] T017 [US3] Render all setup, card, status and result copy simultaneously in EN / LV and provide each resolved field's source link in `src/ui/`.

## Phase 6: User Story 4 - Resume and rematch (P2)

**Independent test**: Reload immediately after reveal, after judgment, and after card settlement without duplicating scores.

- [ ] T018 [US4] Add reload, duplicate-action and rematch regression tests in `tests/persistence.test.js`.
- [X] T019 [US4] Persist each committed phase and offer resume and rematch in `src/game/storage.ts` and `src/ui/`.

## Phase 7: User Story 5 - Release readiness (P2)

**Independent test**: Run content validation, production build and browser walkthrough at laptop and narrow smartphone sizes.

- [X] T020 [US5] Implement responsive keyboard- and touch-accessible styling in `src/style.css`.
- [X] T021 [US5] Document development, checks and Pages release in `README.md`.
- [ ] T022 [US5] Verify acceptance cases A–I, browser interactions, English and Latvian readability and project-subpath deployment against `specs/001-family-quiz/quickstart.md`.

## Dependencies and execution

Setup → foundation → tested core rules for both modes (T008–T009) → vertical slice (T010) → full wall and expanded acceptance coverage → content and translations → recovery and rematch → release checks. Content authoring and styling can be undertaken separately once the content contract is stable, but integration and final validation depend on all preceding work. The initial vertical slice uses a small fixture and is not release-ready until all 300 fields are verified.
