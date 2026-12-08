# Tasks: Quizrunde

**Input**: [spec.md](spec.md), [plan.md](plan.md), [data-model.md](data-model.md), [UI contract](contracts/ui.md)

## Phase 1: Setup

- [ ] T001 Create the TypeScript/Vite project and test scripts in `package.json`, `tsconfig.json`, `vite.config.ts` and `index.html`.
- [ ] T002 Configure static project-subpath build and GitLab Pages publication in `vite.config.ts` and `.gitlab-ci.yml`.

## Phase 2: Foundation

- [ ] T003 Define versioned game, party, card and localized content types in `src/game/types.ts` and `src/content/types.ts`.
- [ ] T004 Implement explicit persistence error handling and state validation in `src/game/storage.ts`.

## Phase 3: User Story 1 - Vertical slice (P1)

**Independent test**: Create players, choose a card, play and settle it in each mode, then choose the next card.

- [ ] T005 [US1] Complete setup, balancing and fixed-order tests for 2–10 players in `tests/setup.test.js` and `tests/game.test.js`.
- [ ] T006 [US1] Complete player setup, valid team counts, balanced shuffle and party order in `src/game/setup.ts`.
- [ ] T007 [US1] Implement setup and mode-selection screens in `src/ui/setup.ts`.
- [ ] T008 [US1] Connect setup, wall, card and next choice into a vertical slice in `src/main.ts` and `src/ui/`.

## Phase 4: User Story 2 - Rules and wall (P1)

**Independent test**: Run acceptance cases A–F and I using both modes and the tenth-field edge case.

- [ ] T009 [US2] Complete deterministic acceptance tests A–F and I in `tests/game.test.js`.
- [ ] T010 [US2] Implement validated card selection, both answer modes, scoring, card settlement and final result in `src/game/game.ts`.
- [ ] T011 [US2] Render six-by-five wall, fixed order, scores and accessible card actions in `src/ui/`.

## Phase 5: User Story 3 - Three languages (P1)

**Independent test**: Play all phases with EN and LV visible alongside DE without switching languages.

- [ ] T012 [US3] Add completeness and structural validation tests for 30 positions and 300 fields in `tests/content.test.ts`.
- [ ] T013 [US3] Create and fact-check 30 original cards with ten distinct DE/EN/LV fields each in `src/content/`.
- [ ] T014 [US3] Add stable-ID content validation, answer variants and optional verified sources in `src/content/validate.ts`.
- [ ] T015 [US3] Render all setup, card, status and result copy simultaneously in DE / EN / LV in `src/ui/`.

## Phase 6: User Story 4 - Resume and rematch (P2)

**Independent test**: Reload immediately after reveal, after judgment, and after card settlement without duplicating scores.

- [ ] T016 [US4] Add reload, duplicate-action and rematch regression tests in `tests/persistence.test.ts`.
- [ ] T017 [US4] Persist each committed phase and offer resume and rematch in `src/game/storage.ts` and `src/ui/`.

## Phase 7: User Story 5 - Release readiness (P2)

**Independent test**: Run content validation, production build and browser walkthrough at laptop and narrow smartphone sizes.

- [ ] T018 [US5] Implement responsive keyboard- and touch-accessible styling in `src/style.css`.
- [ ] T019 [US5] Document development, checks and Pages release in `README.md`.
- [ ] T020 [US5] Verify browser interactions, three-language readability and project-subpath deployment against `specs/001-family-quiz/quickstart.md`.

## Dependencies and execution

Setup → foundation → vertical slice → complete rules → content and translations → recovery and rematch → release checks. Content authoring and styling can be undertaken separately once the content contract is stable, but integration and final validation depend on all preceding work. The initial vertical slice uses a small fixture and is not release-ready until all 300 fields are verified.
