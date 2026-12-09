---
description: "Implementation tasks for picture clues"
---

# Tasks: Picture Clues for Trivia

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [contract](contracts/picture-clues.md), [quickstart.md](quickstart.md)

**Tests**: The specification requires measurable selection, accessibility and missing-image checks. Add focused regression tests for new behavior and use browser checks for rendered interaction and layout.

**Format**: `[ID] [P?] [Story] Description with paths`. `[P]` marks work that can proceed independently without concurrent writes to the same files.

## Phase 1: Setup

**Purpose**: Establish the baseline without changing existing gameplay or user data.

- [X] T001 Run `npm test` and `npm run build` using `package.json`; record baseline results and the existing category, concept, card and field counts in `specs/006-picture-clues/quickstart.md`.
- [X] T002 Inspect existing duplicate identities, category eligibility and card alternatives in `src/content/bank.json` and selection behavior in `src/content/wall.ts`; note baseline limitations in `specs/006-picture-clues/quickstart.md`.

## Phase 2: Foundational

**Purpose**: Define and propagate optional image metadata while preserving text-only content.

- [X] T003 In `src/content/types.ts`, add an optional image for catalog and runtime fields with these model constraints: asset is an “opaque local raster asset name under the dedicated image directory; reject traversal, external URLs, fragments and unsupported extensions”; description contains “nonempty English and Latvian non-spoiling descriptions”; provenance includes creator, image-specific source URL, licence or public-domain basis and supporting URL/evidence, required attribution text and modification statement, distinguishing no modification from missing information.
- [X] T004 In `tests/content.test.js`, cover absent images remaining valid, valid image metadata, malformed local names, missing EN/LV descriptions, incomplete provenance, invalid source/licence URLs and selected-wall validation; these checks must not claim to verify actual reuse rights.
- [X] T005 In `src/content/validate.ts`, implement the image structural checks from T004 for catalog and selected fields, with actionable field-specific diagnostics; retain existing factual draft, rejected and needs-review behavior.
- [X] T006 In `tests/content.test.js`, cover unchanged text-only approval bindings and image-bound review invalidation when an asset, its identity, description or provenance changes.
- [X] T007 In `src/content/validate.ts`, bind image metadata and recorded file identity to approved reviews only when an image exists, preserving the serialized binding of existing image-free fields and never granting approval automatically.
- [X] T008 In `tests/catalog.test.js`, cover propagation of optional image/provenance through open and true/false card selection, no catalog mutation and unchanged text-only selection.
- [X] T009 In `src/content/wall.ts`, copy optional image data into selected runtime fields for both card types without changing six-category random selection, stable game snapshots or draft eligibility.

**Checkpoint**: Image data can be structurally validated and selected; no real image may ship without the rights and credit gates below.

## Phase 3: User Story 1 — Play with picture clues (P1)

**Goal**: Show image clues, preview them before answer revelation and preserve normal play.

**Independent Test**: With a controlled test fixture, play a picture and a text-only card; preview without state change, select and judge the picture field, and review the same image, answer and source.

- [X] T010 [US1] In `src/ui/game.ts`, render each optional image and its bilingual clue in the ten-field ring; provide separate keyboard-accessible preview and select controls without nested buttons or unsolicited answer disclosure, while leaving text-only rendering unchanged.
- [X] T011 [US1] In `src/ui/game.ts`, implement an enlarged pre-answer picture preview with its clue, keyboard dismissal and focus return; opening and closing it must not alter score, selected field, turn or game revision.
- [X] T012 [US1] In `src/ui/game.ts`, display the same image in the existing answer/judgment and review dialogs without changing correct/wrong actions, variants, factual source links or scoring.
- [X] T013 [US1] In `src/style.css`, size pictures proportionally and arrange thumbnails, bilingual clues, preview/select controls and dialogs for ten fields at 1280 × 720 without overlap, clipping or losing recognisable image detail.
- [ ] T014 [US1] Exercise the controlled picture and text-only playthrough in `specs/006-picture-clues/quickstart.md`, including mouse/keyboard preview, focus return, correct/wrong judgment, review and unchanged three-round behavior; record observed results.

**Checkpoint**: This is an internal interaction MVP only; real image content cannot be released before US3's reuse and accessibility gates.

## Phase 4: User Story 2 — Explore diverse visual topics (P1)

**Goal**: Add at least 100 original playable picture fields covering five distinct concepts.

**Independent Test**: Count at least 20 unique new picture fields in each visual topic, verify compatible disjoint card alternatives preserve existing fields, and select and play representative fields from all five topics within existing categories.

- [ ] T015 [US2] In `tests/catalog.test.js`, add an inventory and selection check for at least 100 new playable picture fields across people, road signs, buildings, paintings and animals; require at least 20 per visual topic, preserved existing cards, unique curated identities and seeded reachability without modifying the source catalog.
- [ ] T016 [P] [US2] Research and prepare at least 20 distinct recognisable people questions in temporary `specs/006-picture-clues/drafts/people.json` and associated scratch assets: original EN/LV clues, solutions and variants, answerable non-visual hints, factual sources, stable identities and individual image-rights evidence; check applicable portrait and third-party restrictions.
- [ ] T017 [P] [US2] Research and prepare at least 20 distinct road-sign questions in temporary `specs/006-picture-clues/drafts/signs.json` and associated scratch assets, naming each jurisdiction and citing an appropriate authority for the sign's meaning separately from verified image rights.
- [ ] T018 [P] [US2] Research and prepare at least 20 distinct building-identification questions in temporary `specs/006-picture-clues/drafts/buildings.json` and associated scratch assets, covering recognisable landmarks, alternative names, factual sources and individually verified image rights.
- [ ] T019 [P] [US2] Research and prepare at least 20 distinct painting-identification questions in temporary `specs/006-picture-clues/drafts/paintings.json` and associated scratch assets, identifying the particular work and title variants and verifying rights in the specific reproduction as well as the artwork.
- [ ] T020 [P] [US2] Research and prepare at least 20 distinct animal-identification questions in temporary `specs/006-picture-clues/drafts/animals.json` and associated scratch assets, avoiding ambiguous species and documenting factual sources and individual image permissions.
- [ ] T021 [US2] Compare the five draft sets with one another and `src/content/bank.json` for paraphrased or reversed underlying questions; resolve ambiguity, keep mixed-age suitability and meaningful bilingual non-spoiling clues, and replace unverified or duplicate material rather than count it.
- [ ] T022 [US2] Integrate the verified sets into `src/content/bank.json` within compatible existing categories and concepts, retaining existing cards and adding disjoint alternatives when needed; copy only individually reusable raster assets to `public/quiz-images/` with opaque names and retain image provenance separately from factual sources. Partial: ten new animal fields and 19 enhanced existing fields are integrated across four categories.
- [ ] T023 [US2] Run the inventory/selection checks in `tests/catalog.test.js`, record actual counts and unanswered source or translation issues in `docs/content-review.md`, and remove only the named temporary `specs/006-picture-clues/drafts/` files after their contents are integrated; do not claim independent factual approval.

**Checkpoint**: All five concepts and at least 100 distinct playable fields exist; missing evidence or counts remain explicit blockers.

## Phase 5: User Story 3 — Accessible, reliable and reusable images (P2)

**Goal**: Make image alternatives, failure handling and legally adequate credits usable throughout play.

**Independent Test**: With actual licensed assets, inspect credits and per-file evidence, use the bilingual alternative without seeing the image, and simulate image failure while selecting and judging a field.

- [ ] T024 [US3] In `src/ui/game.ts`, expose meaningful EN/LV non-spoiling image descriptions and answerable text clues to assistive technology; avoid redundant announcements and make loading and failure states visibly and accessibly explicit while preserving field selection.
- [ ] T025 [US3] In `src/ui/game.ts`, provide required credit at the point and in the manner each asset requires, full provenance before answer reveal behind a clear spoiler warning where needed, and full credits in answer/review; make dialogs keyboard accessible, restore focus and open external links only by player action.
- [ ] T026 [US3] In `src/style.css`, make image loading/failure statuses and credit controls visible and operable in the ring and dialogs at 1280 × 720 without obscuring clues, controls or answers.
- [ ] T027 [US3] In `tests/content.test.js` and `tests/catalog.test.js`, add focused cases that reject missing or malformed image-rights metadata for draft and approved fields, preserve recorded provenance through selection and identify changed image identity; retain factual drafts without asserting independent review.
- [ ] T028 [US3] Audit every referenced `public/quiz-images/` asset against its record in `src/content/bank.json`: verify file existence and decoding, file identity, creator, source, permission or licence/public-domain evidence, attribution, modifications and applicable third-party rights; record evidence and unresolved items in `docs/content-review.md`, and exclude any asset that cannot be justified.
- [ ] T029 [US3] Follow `specs/006-picture-clues/quickstart.md` to block an image request and check visible/accessible bilingual failure, answerable clues, scoring, spoiler warning, keyboard focus and required credits; verify the selected card continues to work without a silent replacement.

**Checkpoint**: Rights are established for every distributed asset, and unavailable images do not make a field unplayable.

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T030 In `README.md` and `docs/content-review.md`, document picture clues in existing categories, the image asset/provenance workflow, credits, factual draft status, actual content counts and cross-game repetition limitation.
- [ ] T031 Using `specs/006-picture-clues/quickstart.md`, verify all five concepts, representative long bilingual clues and ten-image layouts at 1280 × 720; measure image payload/loading, preview, answer/review, source and credit controls, failure states, fullscreen and keyboard operation, and record actual results.
- [ ] T032 Using `vite.config.ts` and `specs/006-picture-clues/quickstart.md`, verify bundled image URLs on the Vite development server and in the production build served under a nested project path; resolve asset-path failures without introducing a runtime third-party dependency.
- [ ] T033 Run `npm test`, `npm run typecheck` and `npm run build` from `package.json`; fix feature-caused regressions and report any pre-existing failures or build warnings.
- [ ] T034 Reconcile every gate in `specs/006-picture-clues/plan.md` against actual content counts, per-file rights evidence, browser measurements and test results; update `specs/006-picture-clues/quickstart.md` and mark only genuinely completed tasks in `specs/006-picture-clues/tasks.md`.

## Dependencies & Execution Order

### Phase and story dependencies

- **Setup**: T001 and T002 establish baseline and catalog inventory.
- **Foundational**: T003 → T004–T005 and T006–T007; T008–T009 depend on the resulting image shape and validation. All stories use this shared foundation.
- **US1**: T010 → T011–T013, followed by T014. Use controlled synthetic fixtures; production image content must also satisfy US3.
- **US2**: T015 can use synthetic fixtures after the foundation. T016–T020 are independent research in separate draft files; T021 compares their combined content with existing questions, T022 integrates them into compatible existing categories, and T023 checks them and cleans up the named drafts.
- **US3**: T024–T026 build on US1's UI; T027 can use controlled fixtures after the foundation but must not concurrently edit tests with T015. T028 depends on T022's actual assets. T029 depends on the integrated UI, credits and real content. US3 does not require independent factual approval, but verified rights are mandatory.
- **Release**: T030–T034 follow the relevant finished stories. US1 alone is not a releaseable feature: the 100-field inventory, image rights, accessible fallback, credits, layout and build gates all remain mandatory.

### Parallel opportunities

- T016–T020 may run concurrently only in their distinct draft files and scratch asset paths; serialize the merge into `src/content/bank.json`.
- US2 research can proceed while US1 implements the UI after the foundation. Do not edit `src/ui/game.ts`, `src/style.css`, or the same test file concurrently across stories.
- T027 can be prepared independently of UI work after the foundation, provided its test-file edits do not overlap T015; T028 requires the final real assets.

## Parallel Examples

### User Story 1

Once T010 defines the picture-field structure, T011 (`src/ui/game.ts`) and T013 (`src/style.css`) may be developed independently; serialize T011 and T012 because both modify `src/ui/game.ts`. T014 follows integration.

### User Story 2

Research T016–T020 in separate topic-specific draft files and scratch directories, then perform T021–T023 as a single coordinated catalog merge and audit.

### User Story 3

Prepare T027's metadata regressions independently from T024–T026's UI work without overlapping test-file edits; perform the actual rights audit T028 only after T022, and T029 after the relevant UI work.

## Implementation Strategy

1. Establish the baseline and optional-image foundation.
2. Implement and independently test US1 with controlled fixtures as the internal MVP.
3. Research and integrate US2's five topics and at least 100 fields; US3's rights and accessibility work can proceed alongside non-conflicting research.
4. Release only after all US2/US3 gates and cross-cutting browser, deployment, tests and documentation checks pass. If any gate is blocked, report the exact missing evidence rather than treating draft or structural metadata as verified rights.
