---
description: "Implementation tasks for the unified, diverse question catalog"
---

# Tasks: Unified, Diverse Question Catalog

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [contract](contracts/catalog-and-game.md), [quickstart.md](quickstart.md)

**Tests**: The specification and plan require measurable validation. Write focused regression tests before the corresponding behavior where practical. The existing project needs no new dependency unless a required tool is actually missing.

**Format**: `[ID] [P?] [Story] Description with paths`; `[P]` denotes work with no unfinished prerequisite or competing file writes. Story labels refer to the four stories in the specification.

## Phase 1: Setup

**Purpose**: Establish a safe baseline and confirm the proposed catalog format is supported.

- [X] T001 Run `npm test` and `npm run build` from `package.json` before editing, record the results in `specs/005-unified-question-catalog/quickstart.md`, and preserve existing user changes and browser storage.
- [X] T002 Verify that the existing Node.js 24, TypeScript and Vite configuration in `package.json` and `tsconfig.json` can import and type-check the proposed `src/content/bank.json`; remove any named temporary probe afterward and do not install dependencies without a missing-dependency failure.

## Phase 2: Foundational

**Purpose**: Define shared catalog, validation and review invariants without replacing the existing playable application prematurely.

- [X] T003 In `src/content/types.ts`, define types for the one catalog, category, concept, card, field, source, legacy disposition and review record, quoting the model invariants: IDs are “explicit nonempty stable strings”; a category has “five ordered concept/level associations”; a card has “exactly ten ordered references”; fields have bilingual hint/solution and variants, relevant sources, canonical duplicate identity, and applicable fact or truth.
- [X] T004 In `tests/content.test.js`, add focused initially failing cases for malformed catalog references, duplicate IDs, missing EN/LV or unsafe sources, incorrect true/false structure, and approval without each required factual, source, translation, age, duplication and reuse check; verify edited reviewed content and expired/invalid recheck dates do not remain approved.
- [X] T005 In `src/content/validate.ts` and `src/content/types.ts`, implement typed structural validation, contributor-facing exclusion reasons and offline review freshness: “substantive content change … → `needs-review`/`rejected`”; bind approval deterministically to the prompt, field text, variants, sources, fact/truth, category/concept, teen classification and time scope, and compare explicit expiry/recheck dates in UTC without network or automatic approval.

## Phase 3: User Story 1 — A single trustworthy catalog (P1)

**Goal**: Unify and trace existing content without fabricating review or losing the currently working game during migration.

**Independent Test**: Trace an original and an imported field through the authoritative catalog and ID mapping, edit a test record, and verify an approved correction feeds the derived playable content. Verify all 557 prior unique IDs and 23 filler appearances are accounted for.

- [X] T006 [US1] In `tests/catalog.test.js`, add migration regressions for all 300 original and 257 imported field IDs, the 23 filler references, bilingual values, variants, sources and truth values; verify reorder-independent IDs and that missing, duplicate, merged and excluded records have explicit dispositions.
- [X] T007 [US1] Inventory the existing generated fields in `src/content/catalog.ts` and imported fields in `src/content/imported.ts`; record every original ID, full meaning, prompt, source and reuse of the three incomplete imports in `src/content/bank.json`, retaining the existing files as migration inputs until the mapping has been verified.
- [X] T008 [US1] Populate `src/content/bank.json` as the single authoritative catalog with canonical category/concept/card/field records and an old-ID → canonical-ID or documented merge/exclusion mapping; preserve unchanged IDs and variants, count filler references only once and mark existing material unreviewed unless actual review evidence exists.
- [X] T009 [US1] In `src/content/catalog.ts` and `src/content/concepts.ts`, prepare and test a typed catalog view derived solely from `src/content/bank.json` and explicit concepts; preserve the current runtime until the T034 cutover, retain migration inputs until T006–T008 verify their disposition, and do not ship a fallback that plays unapproved records.
- [X] T010 [US1] Verify the independent trace/correction scenario in `tests/catalog.test.js` and record the 557-ID/23-filler comparison and remaining unresolved dispositions in `docs/content-review.md`; retain legacy-storage tests independently without reading or changing browser saves.

## Phase 4: User Story 2 — Discover more categories and questions (P1)

**Goal**: Research and curate at least 1,500 distinct reviewed fields in at least 15 categories, including integrated teen-relevant content.

**Independent Test**: Independently count approved unique fields by category and concept, audit review evidence and validate at least 20 reviewed teen-relevant fields per eligible category; no repeated labels or filler count as new questions.

- [X] T011 [P] [US2] In `docs/content-review.md`, create a source-backed 15-category × five-concept research matrix from `specs/005-unified-question-catalog/spec.md`; distinguish verified topic leads from unverified links, identify appropriate primary sources, creative question types, Latvian/Baltic coverage, rights and planned 13–18 relevance without sharing private repository content with external services.
- [ ] T012 [US2] In `src/content/bank.json`, research and draft Music: five genuinely distinct concepts, at least 20 distinct fields per concept and 20 teen-relevant fields overall; retain suitable existing questions and record claim-specific sources, original/permitted wording, EN/LV answers and variants.
- [ ] T013 [US2] In `src/content/bank.json`, research and draft Film and TV under the same five-concept, 20-fields-per-concept and 20-teen-field minimums; scope works and editions and preserve suitable existing fields and sources.
- [ ] T014 [US2] In `src/content/bank.json`, research and draft Sport and movement with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; specify rule, event or date where answers could vary.
- [ ] T015 [US2] In `src/content/bank.json`, research and draft World and geography with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; treat a capital/country question and its reversal as the same underlying fact.
- [ ] T016 [US2] In `src/content/bank.json`, research and draft Everyday science with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; verify scientific scope, true/false values and applicable variants.
- [ ] T017 [US2] In `src/content/bank.json`, research and draft Food and drink with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; make ambiguous ingredients and regional claims sufficiently specific.
- [ ] T018 [US2] In `src/content/bank.json`, research and draft Latvia and the Baltics with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; use claim-specific sources and preserve accessible English/Latvian meaning.
- [ ] T019 [US2] In `src/content/bank.json`, research and draft Nature and wildlife with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; avoid ambiguous species, habitats and unsafe activity prompts.
- [ ] T020 [US2] In `src/content/bank.json`, research and draft Space and astronomy with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; scope time-sensitive discoveries and use claim-specific evidence.
- [ ] T021 [US2] In `src/content/bank.json`, research and draft Games and play with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; specify relevant game edition/platform and document source and reuse rights.
- [ ] T022 [US2] In `src/content/bank.json`, research and draft Digital life and media with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; ensure safe, unambiguous and age-appropriate scenarios.
- [ ] T023 [US2] In `src/content/bank.json`, research and draft Art and design with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; identify the source and rights for each referenced work.
- [ ] T024 [US2] In `src/content/bank.json`, research and draft Books and stories with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; use original question wording, specified works/editions and documented reuse rights.
- [ ] T025 [US2] In `src/content/bank.json`, research and draft History and inventions with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; scope dates and avoid unsupported single-inventor or culturally narrow claims.
- [ ] T026 [US2] In `src/content/bank.json`, research and draft Puzzles and mathematics with five distinct concepts, at least 20 fields each and 20 teen-relevant fields; ensure every puzzle has an unambiguous, independently checked answer.
- [ ] T027 [US2] In `src/content/bank.json`, compare all retained and new fields semantically across categories and concepts; assign reviewed underlying-question keys, document merges/exclusions, and reject paraphrases, reversed facts, translations and reused filler from distinct counts without merging genuinely different facts.
- [ ] T028 [US2] Independently review every candidate field and variant in `src/content/bank.json` against its actual claim-specific sources, EN/LV wording, teen suitability, duplicate identity and reuse basis; record evidence, role/date and substantive-content binding, and leave inaccessible, ambiguous or unverified records unapproved rather than asserting review.
- [ ] T029 [US2] In `tests/catalog.test.js`, add a release-inventory audit for “at least 1,500 distinct, approved fields across at least 15 eligible categories”, five concepts and “at least 20 distinct approved fields per concept”, two disjoint ten-field cards per position and “at least 20 reviewed fields” relevant to ages 13–18 per category.
- [ ] T030 [US2] Run the inventory audit and document actual approved, draft and unresolved totals per category/concept and teen classification in `docs/content-review.md`; do not mark this story complete or release the feature if the 1,500/15 and individual-review gates fail.

## Phase 5: User Story 3 — Varied games without repeated concepts (P1)

**Goal**: Draw six eligible categories and 30 complete cards from the unified catalog while retaining existing gameplay and no-save behavior.

**Independent Test**: With a synthetic reviewed fixture, deterministically exercise all eligible categories and candidates, generate 100 walls, and validate six unique categories, 30 cards, 300 unique fields, five distinct concepts per category and two disjoint sets per position.

- [ ] T031 [US3] In `tests/catalog.test.js` and `tests/content.test.js`, add initially failing cases for six-of-15 selection, deterministic seeds, nonzero reachability of each eligible option, missing eligibility, fewer than six categories, invalid randomness, duplicate underlying questions across positions, incomplete cards and no catalog mutation.
- [ ] T032 [US3] In `src/content/validate.ts`, separate whole-catalog eligibility from selected-wall validation; require five distinct concepts, two disjoint ten-field approved candidates per position, “at least 100 distinct approved fields” and “at least 20 distinct approved fields” relevant to ages 13–18 per selectable category, plus explicit reasons for exclusions.
- [ ] T033 [US3] In `src/content/wall.ts`, use the existing injectable `shuffled` helper to select six distinct eligible categories and one complete approved card at each level, producing an immutable six-category/30-card view with unique category, card, field and underlying-question IDs; surface invalid random input or insufficient content rather than filling gaps.
- [X] T034 [US3] In `src/main.ts` and `src/ui/game.ts`, pass only the selected six labels and 30 cards to the existing game and preserve bilingual error handling, answer/variant/source dialogs and 30-card/ten-field transition invariants. The user removed the mandatory review gate on 2026-12-09; draft fields may be played without being presented as approved, while rejected and needs-review fields remain excluded.
- [ ] T035 [US3] In `tests/catalog.test.js` and `tests/game.test.js`, validate at least 100 seeded wall selections, all candidate-position pairs and disjoint alternatives, every eligible option's reachability, stable in-game card lookup, scoring, passes, turns and three-round progression; preserve meaningful legacy storage/resolver tests while documenting any changed resolver contract.
- [ ] T036 [US3] Using `specs/005-unified-question-catalog/quickstart.md`, browser-measure every released card and each answer dialog with ten parties and longest category names at 1280 × 720: actual text/element bounds, overlaps, scroll dimensions, ≥14 CSS-pixel text, variants and source access; also check resizing, keyboard, touch and fullscreen.
- [ ] T037 [US3] Using `specs/005-unified-question-catalog/quickstart.md`, play individual and team games offline through correct/wrong/pass, three rounds and rematch; instrument storage methods on an isolated origin and verify existing valid and invalid saved values remain byte-for-byte unchanged and no game/question history is read, written or deleted.

## Phase 6: User Story 4 — Review and maintain the bank (P2)

**Goal**: Make stale, ambiguous, unapproved and insufficient content traceable and safely unavailable for play.

**Independent Test**: Introduce a duplicate, missing translation, unsupported answer/source and time-sensitive record; verify contributor-facing review status, exclusion, reapproval after actual review and a clear error if fewer than six categories remain.

- [ ] T038 [US4] In `tests/content.test.js`, add focused regressions proving that changes to each review-bound substantive property, missing check evidence, expired UTC recheck dates and duplicate/inverse keys invalidate or exclude approval; test mixed eligible/ineligible catalogs and the six-to-fourteen runtime versus 15-category release boundary.
- [ ] T039 [US4] In `src/content/validate.ts` and `src/content/bank.json`, implement or complete actionable per-ID diagnostics and explicit `draft`/`needs-review`/`approved`/`rejected` transitions; protect claim-specific factual and reuse review from being replaced by URL syntax checks, default flags or fabricated approvals.
- [ ] T040 [US4] In `docs/content-review.md`, document the contributor workflow for identifying an ambiguous answer, accepting legitimate variants, consulting actual sources, English/Latvian and age review, duplication/rights decisions, recheck dates and reasons for rejection or quarantine.
- [ ] T041 [US4] In `src/content/bank.json`, demonstrate the review workflow on retained and new records: a reviewed correction invalidates prior evidence, preserves old-ID provenance and returns to play only after the actual required checks are recorded.
- [ ] T042 [US4] In `tests/content.test.js` and `tests/catalog.test.js`, verify deterministic review binding across changes to prompt, answer, translation, variants, source, truth/fact, category/concept, teen classification and time scope; distinguish automated structural checks from human review of relevance and rights.
- [ ] T043 [US4] Exercise the independent review/error scenarios from `specs/005-unified-question-catalog/quickstart.md` and record actual evidence and unresolved IDs in `docs/content-review.md`; do not mark source relevance, translation or suitability as checked based only on URLs or synthetic fixtures.

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T044 In `README.md`, document the single catalog location, random category selection, reviewed question totals, offline fresh-game behavior, cross-game repetition limitation and current factual/translation/reuse review status.
- [ ] T045 Using `specs/005-unified-question-catalog/quickstart.md`, measure startup/selection with the completed catalog and check all supported viewport, focus, touch, fullscreen, source-link and offline scenarios; record measured regressions and any unavailable checks rather than claiming success from proxy tests.
- [ ] T046 After T029–T043, run `npm test` and `npm run build` from `package.json`, resolve regressions caused by this feature and report any pre-existing failures without installing unnecessary dependencies.
- [ ] T047 Reconcile every release gate from `specs/005-unified-question-catalog/plan.md` against actual review and browser evidence in `docs/content-review.md`: ≥1,500 distinct approved fields, ≥15 eligible categories, five concepts, ≥20 fields per concept and teen-relevant fields per category, two disjoint sets, 100 seeded games and all rendered cards/popups.
- [ ] T048 Update `specs/005-unified-question-catalog/quickstart.md` with final test/build, migration, content-review and browser results; mark only genuinely completed tasks in `specs/005-unified-question-catalog/tasks.md` and explicitly report blockers if any question, review or layout gate remains open.

## Dependencies & Execution Order

### Phase and story dependencies

- T001 → T002 → T003 → T004 → T005 establish the baseline, format and shared review/validation foundations.
- **US1**: T006 → T007 → T008 → T009 → T010. Do not remove or deactivate legacy content before complete migration evidence exists. The unified catalog can be tested using fixtures without falsely approving real fields.
- **US2**: T011 can research independently after the foundation; T012–T026 all edit the same catalog and must be serialized or prepared in explicitly isolated staging artifacts and merged without competing writes. T027 follows the drafts; T028 follows real source research and applies T005's review binding; T029–T030 follow the resulting approvals. A source URL or AI-generated label is not an independent review.
- **US3**: T031 can use synthetic fixtures after T005; T032 → T033 → T034. The user subsequently removed the independent-review prerequisite, so T034 now permits draft content; the former T028 approval prerequisite no longer applies. T035 follows implementation; T036–T037 require integrated real content and gameplay.
- **US4**: T038–T042 extend shared review validation and can be developed with fixtures after T005; they must coordinate writes with T031–T032 and T027–T028. T043 requires actual reviewed content and the integrated runtime. If the review workflow reveals defects, repeat affected US2 approvals before acceptance.
- **Release**: T044–T048 depend on their referenced completed work. US1 is a staging MVP, not permission to ship unreviewed content. Final release requires all four stories and every numerical, factual and layout gate.

### Parallel opportunities

- T011 (`docs/content-review.md`) and T006 (`tests/catalog.test.js`) can proceed independently after the foundation; coordinate before either updates review documentation.
- US3 selection tests can be designed using isolated fixtures while US2 researches categories; do not concurrently edit the same test or catalog files.
- Category research and independent factual/language/reuse review can occur in parallel only in separate, non-authoritative staging artifacts; serialize reconciliation into `src/content/bank.json` and preserve a single authoritative source.
- Browser verification of isolated finished scenarios may run in parallel on separate local origins, without touching unrelated stored data. Full release measurements still cover all cards and fields.

## Implementation Strategy

1. **Staging MVP**: Build the typed, review-aware unified source and prove complete provenance for the existing 557 IDs and 23 filler references. Keep current runtime intact until a genuinely eligible catalog is available.
2. **Content increment**: Curate all 15 categories and five concepts, then individually review and record at least 1,500 distinct fields, including at least 20 teen-relevant fields per category. Unreviewed material remains excluded.
3. **Game increment**: Select six eligible categories and complete cards using deterministic, testable randomness; retain the 30-position wall, transient state and established game rules.
4. **Review and release**: Verify stale/ambiguous content handling, exhaustive content and layout gates, all tests and build. If the required human/source/translation review or any measurable gate is unavailable, leave its tasks open and report the feature as incomplete.
