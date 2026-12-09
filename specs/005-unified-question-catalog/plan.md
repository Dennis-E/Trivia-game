# Implementation Plan: Unified, Diverse Question Catalog

**Branch**: `005-unified-question-catalog` (Spec Kit feature context; no branch created or switched) | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: [Feature specification](spec.md)

## Summary

Consolidate the current 557 distinct field IDs into one contributor-maintained catalog, preserving provenance and explicitly marking unverified material. Research, write and independently review enough additional bilingual material to reach at least 1,500 distinct approved fields across at least 15 categories. Each category has five distinct concepts and at least two non-overlapping ten-field cards per position; at least 20 fields per category are reviewed as relevant and suitable for ages 13–18. At game start, randomly select six eligible categories and one complete card per position. Keep the existing in-memory 30-card wall, game rules, source access, bilingual display and no-save behavior.

The content threshold and field-by-field review are release gates, not achievements of this planning step. Do not silently fall back to the existing unreviewed content or mark questions approved because they have valid links or pass automated tests.

## Technical Context

**Language/Version**: TypeScript 5.9 and Node.js 24.
**Primary Dependencies**: Vite 7, browser DOM, existing Node test runner; no new dependency planned.
**Storage**: One local, version-controlled catalog and review/provenance data; game state and selection are volatile. No network access or browser storage is required during play; old stored values remain untouched.
**Testing**: `npm test` (`node --test`), `npm run build` (TypeScript and Vite); structured content audit, individual source/language/reuse review, and browser layout/interactions.
**Target Platform**: Current desktop browsers; landscape viewport at least 1280 × 720 CSS pixels with keyboard, touch and fullscreen support.
**Project Type**: Local bilingual browser application, no backend.
**Performance Goals**: Catalog selection and validation must not block normal game setup perceptibly; measure startup and selection with the completed catalog and report regressions against the current app, rather than inventing an unrequested latency guarantee.
**Constraints**: No stored game or cross-game history; no runtime network dependency; facts, translations and reuse rights require actual review; visible text ≥14 CSS pixels with no scrolling, clipping or overlap at the supported minimum.
**Scale/Scope**: ≥15 eligible categories × 5 concepts × ≥20 approved distinct fields = ≥1,500; at least 20 teen-relevant approved fields per category. Each game selects 6 × 5 cards × 10 fields.

## Constitution Check

- **Before research**: `.specify/memory/constitution.md` is an unfilled template, not an adopted constitution; no additional enforceable gates are stated. Pass.
- **After design**: Existing stack and one catalog source are sufficient; no extra service, personal information, persistent game history or dependency is required. Human factual, translation and reuse review remains a release gate. Pass.

## Project Structure

### Documentation (this feature)

```text
specs/005-unified-question-catalog/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/
│   └── catalog-and-game.md
├── quickstart.md
└── tasks.md             # created later by /speckit-tasks
```

### Source Code

```text
src/
├── content/
│   ├── bank.json        # proposed single authoritative catalog, including review and provenance
│   ├── types.ts         # catalog and selected wall types
│   ├── validate.ts      # structural, eligibility and selected-wall validation
│   └── wall.ts          # eligible category and complete-card selection
├── main.ts              # starts a volatile game from a selected wall
├── game/                # existing game transitions and legacy storage module
├── ui/                  # existing game board, error messages and answer dialogs
└── style.css            # arena and board layout
tests/                   # Node tests for catalog, selection, gameplay and legacy storage
docs/content-review.md   # review instructions and honest release status
README.md                # catalog and usage documentation
```

**Structure Decision**: Use one structured, contributor-editable `src/content/bank.json` as the sole authoritative inventory; use typed validation and derivation helpers, not a second hand-maintained catalog or prompt-to-concept registry. Verify TypeScript/Vite JSON import and Node test compatibility early; do not install dependencies unless an actual missing-dependency failure requires one. Existing original/import files are migration inputs, not parallel runtime sources. Preserve traceability and do not destroy originals before verified migration; any retained historical copies must be clearly non-authoritative.

## Design and Execution Sequence

1. **Baseline and migration inventory**: Run existing tests/build; extract current authored 300 fields and 257 imported fields, including prompt, variants, source, type, truth and stable field ID. Record the 23 filler appearances as references to original IDs, not new questions. Produce a complete old-ID → canonical-ID/disposition mapping inside the unified catalog. Preserve original values and identity unless a reviewed correction, merge or exclusion is documented. Never assign approval to an unreviewed migrated field.
2. **Single source and review workflow**: Model categories, five explicit concepts per category, complete ten-field card candidates, canonical fields, duplicate keys and review evidence in the one catalog. Record source-specific factual, translation, age, reuse and duplicate checks, reviewer identity/role, dates and rationale by stable field ID. A review applies to the actual question, bilingual prompt/answers, variants, sources, fact, truth, classification and freshness information; a substantive edit invalidates approval until reviewed again. Time-sensitive items use a concrete expiry/recheck date so eligibility can be assessed offline. No source URL alone proves an answer or rights.
3. **Content production and approval**: Develop a 15-category × 5-concept matrix from the specification's diverse research leads; select at least 20 distinct fields per concept and 20 teen-relevant fields per category. Research actual authoritative claim-specific sources, author original/reuse-permitted questions and EN/LV wording, and independently review every field and all variants. Compare duplicates semantically, including paraphrases, reversed facts, different translations and copied filler; record deliberate merge/exclusion decisions. Use reviewers capable of assessing Latvian and age suitability. Stop short of the release gate if evidence or review is unavailable.
4. **Validation and selection**: Separate catalog validation from the existing 6-by-5 selected-wall validation. Eligibility requires complete, current review evidence, valid source/field structures, five distinct concepts, ≥2 disjoint approved ten-field candidates per concept, and ≥20 teen-relevant approved fields per category. Shuffle eligible categories using the existing injectable `shuffled` helper and take six; for each of five positions select a complete eligible card randomly. Reject duplicate category, card, field and curated underlying-question identities in the selected wall. Each eligible category and each candidate card must have a nonzero selection chance. Selection must expose actionable errors if fewer than six categories qualify; the release audit additionally requires ≥15 and ≥1,500.
5. **Gameplay integration**: Pass only the six selected category labels and 30 selected cards to `showGame`, not the complete catalog. Retain `createGame`'s 30 distinct card IDs, ten field IDs per card, stable lookup for the lifetime of the game, current scoring and three-round progression. No selection/history is written to storage. Preserve legacy storage module/tests where used independently; do not add a runtime resume path. Adapt or replace `resolveWall` callers and tests deliberately: a transient randomly selected wall is not reconstructed from old stored IDs in the running app.
6. **Verification and documentation**: Add focused structural/semantic tests, deterministic selection edge cases, 100 generated wall checks and a complete candidate audit. Review every field independently, including licenses and translated variants; track evidence and unresolved IDs. Measure actual layout, font size, overlaps, scroll and popup/source visibility for all released cards and fields, including long category names and ten parties at 1280 × 720. Exercise gameplay, errors, keyboard, touch, fullscreen, offline operation, resize and untouched old storage. Update README and content-review guidance and run tests/build. Release only when every required count and review gate passes.

## Release and Regression Gates

- **Migration**: Every one of the 557 original/imported field IDs has a disposition and mapping; 23 duplicate filler appearances are not added as questions. Preserve the existing source data until the mapping has been verified.
- **Approved inventory**: ≥15 eligible categories, ≥1,500 distinct approved fields, ≥20 per concept, ≥20 teen-relevant per category; every position offers ≥2 non-overlapping ten-field cards. These are counts of actual reviewed fields, not copies, alternative labels or syntactically valid URLs.
- **Review**: Each approved field has traceable, current evidence for factual claims/variants, EN/LV equivalence, age suitability, duplication and reuse rights. Review evidence is invalidated on substantive changes or expiry; unresolved items remain unplayable.
- **Selection**: Exhaustively compare all candidates at different levels and disjoint pairs per position; verify no possible simultaneously selected fields have the same canonical underlying-question identity. In 100 seeded games verify 6 unique categories, 30 unique cards and 300 unique fields, category/concept correctness and reproducibility. Test every eligible category and candidate is reachable with controlled random values.
- **Runtime**: Test fewer than six eligible categories and incomplete/expired content; show errors without fake fallback. With six to fourteen eligible categories, gameplay may proceed, but the ≥15/1,500 release audit must fail. Exercise correct/wrong/pass, three rounds and rematch with randomized categories; no storage reads/writes/deletions and no network at startup or play.
- **UI**: Measure every shipped card and each answer popup with longest names and ten parties at 1280 × 720, plus larger windows, supported resizing and existing accessibility/fullscreen scenarios. Do not infer this gate from unit tests or a small sample.
- **Final**: `npm test` and `npm run build` pass; `docs/content-review.md` and the feature validation guide state actual review/browser results and any remaining blockers.
