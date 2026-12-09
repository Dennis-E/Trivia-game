# Implementation Plan: Picture Clues for Trivia

**Feature context**: `006-picture-clues` | **Git branch**: `main` (unchanged) | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: [Feature specification](spec.md)

## Summary

Extend the unified catalog and selected-wall model with optional image clues, distributed through existing topical categories rather than a separate picture category. Research and author at least 100 distinct bilingual picture fields, with individually established image reuse rights and factual sources. Add compatible alternative cards where necessary without replacing existing questions. Show recognisable, accessible picture clues in the existing ten-field ring, allow preview without revealing the answer, and retain the current answer, scoring and review flow. The counts and remaining browser checks are goals, not achievements of this plan.

## Technical Context

**Language/Version**: TypeScript 5.9, Node.js 24.
**Primary Dependencies**: Vite 7 and browser DOM; Node's existing test runner. No new dependency planned.
**Storage**: `src/content/bank.json` remains the authoritative catalog; licensed picture files are bundled as static assets. Game state and question selection remain in memory.
**Testing**: `npm test`, `npm run typecheck`, `npm run build`; focused content and selection tests; manual/browser verification of visual, keyboard and failure cases.
**Target Platform**: Existing desktop browser support, landscape viewport of at least 1280 × 720 CSS pixels, keyboard and fullscreen.
**Project Type**: Local bilingual browser application, without a backend.
**Performance Goals**: Measure image payload and loading on representative cards; resize assets without making their relevant details unrecognisable. Report observed regressions rather than claiming an unmeasured threshold.
**Constraints**: Preserve random selection, 30-card wall, ten fields per card, three rounds and no saved game. Only distribute individually verified reusable images. Preserve text-only fields and do not require independent factual approval for drafts. Fit usable images, bilingual clues, controls and answers within the existing supported viewport.
**Scale/Scope**: At least 100 new distinct image fields: at least 20 for each of five visual topics covering people, road signs, buildings, paintings and a fifth topic. Preserve existing categories and make new cards compatible alternatives at existing positions.

## Constitution Check

- **Before research**: `.specify/memory/constitution.md` is an unfilled template, not an adopted constitution; no additional project-specific gates can be derived. Pass.
- **After design**: Reuse the current catalog, selection, game and test infrastructure. No new service, persisted game history or dependency is required; image rights and verification remain explicit release gates. Pass.

## Project Structure

### Documentation (this feature)

```text
specs/006-picture-clues/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/
│   └── picture-clues.md
├── quickstart.md
└── tasks.md              # created later by /speckit-tasks
```

### Source Code

```text
src/
├── content/
│   ├── bank.json         # authoritative questions, image metadata and provenance
│   ├── types.ts          # optional image field and credit types
│   ├── validate.ts       # catalog, selected-wall and review binding validation
│   └── wall.ts           # select and materialize image fields
├── ui/
│   ├── game.ts           # ring, preview, answer, review and credit controls
│   └── text.ts           # existing bilingual rendering
└── style.css             # image sizing and accessible layout
public/quiz-images/       # proposed local, opaque-name raster assets
tests/
├── catalog.test.js       # selection, metadata, duplicate and binding tests
└── content.test.js       # selected-wall compatibility and validation tests
docs/content-review.md    # image sourcing and factual draft distinctions
README.md                 # describe feature, credits, limits and asset workflow
```

**Structure Decision**: Use the existing single catalog and optional image data, not a second question bank or a remote image service. Store locally distributable raster assets in Vite's `public` directory, resolve their URLs with the configured Vite base, and explicitly verify both dev and project-subpath production builds. Keep attribution and factual provenance separately traceable.

## Design and Execution Sequence

1. **Baseline and inventory**: Run the existing tests and build. Inspect current categories, duplicate identities and candidate sets before integrating picture questions. Record baseline category/field counts and preserve existing fields, review bindings, selection and text-only rendering.
2. **Content and rights**: Research five distinct concepts: identify a person, interpret a jurisdiction-specific road sign, identify a building, identify a painting, and identify an animal. For each, prepare at least 20 original, distinct questions with English and Latvian clues/answers, accepted variants and factual sources. For each actual picture, verify source, creator, applicable licence/public-domain basis, any required attribution, restrictions and modifications; retain a traceable file-specific record. Check separately for third-party rights and portrait-related restrictions where relevant. Source sites and URL syntax alone are not proof. Only assets with adequate evidence and a credit presentation compatible with their terms may ship. Factual drafts may remain drafts and must not be presented as independently approved.
3. **Content assembly**: Place questions into compatible existing categories and concepts; add non-overlapping ten-field alternatives where needed, with stable IDs and curated duplicate identities. Compare all new identities and facts with existing catalog fields, including inverse formulations. If a valid asset, translation or answerable non-visual clue cannot be established, replace it or leave the goal unmet rather than fabricate it.
4. **Schema and validation**: Add optional typed image metadata to catalog and runtime fields. Validate local asset names, bilingual alternative descriptions, provenance, source/licence links and modifications. Reject malformed or incomplete image data explicitly, while existing fields without images stay valid. Bind image metadata to factual review only when an image exists, preserving old text-only bindings. Validate actual asset existence and content/metadata correspondence in an offline content audit; syntactic checks do not prove licensing.
5. **Selection and interaction**: Propagate optional images through `selectCatalogWall` for both open and true/false fields and selected-wall validation without mutation. In the ten-field ring, use a separate keyboard-accessible preview control for each picture alongside the existing select-field control; no nested buttons. Preview enlarges the picture and clue without revealing the answer; selecting the field still opens the existing answer/judgment dialog. Show image and credits again on answer and review. Keep pre-answer credits accessible with a clear warning when they can reveal answers; satisfy each licence's requirements at the point of use, not merely after the game.
6. **Fallback and accessibility**: Each image has meaningful EN/LV non-spoiling descriptions and a bilingual clue that remains answerable without the image. Indicate loading and failed images visibly and accessibly; keep the clue and selection usable, do not award points or substitute content. Ensure focus, keyboard closure and return to the triggering control for preview and credit dialogs. Preserve readable alternatives even when the image does not load.
7. **Verification and documentation**: Add focused structural, optional-field, review-binding, selection, broken-image and gameplay regression checks. Audit actual image bytes and per-file rights; count 100 distinct playable image fields and 20 per concept. Measure ten pictured fields and long bilingual examples at 1280 × 720, exercise preview, selecting, judging, review, focus and explicit load failure. Check Vite dev and built project-subpath asset resolution. Update README and content-review guidance with observed counts, actual evidence and known limitations.

## Release and Regression Gates

- **Inventory**: At least 100 *new* distinct playable image fields, 20 per visual topic, distributed in existing categories. Preserve original cards and avoid duplicate facts, including inversions, across potentially simultaneous fields.
- **Rights**: Every actual asset has file-specific, documented rights evidence and required credits, including modification and third-party considerations. Do not equate public availability, a valid URL or factual review with permission. If the required on-screen credit conflicts with hiding an answer, choose an asset or presentation that satisfies both.
- **Accessibility and failure**: Picture and meaningful bilingual text are available before answer selection; non-visual descriptions do not reveal answers; each unavailable image produces a visible, accessible status while its text alternative remains answerable.
- **Selection and state**: Existing seeded selection tests and focused image cases prove preservation of image metadata, six unique categories, 30 unique positions and 300 distinct fields; both picture and text-only questions remain reachable. Scoring and review are unchanged; no cross-game uniqueness is claimed.
- **Viewport and build**: At 1280 × 720, verify all ten pictured fields and controls remain visible, recognisable and operable without overlap; check longer bilingual hints, preview, missing images, credits and answer dialogs. Verify packaged images on the normal Vite server and under a production subpath.
- **Final**: `npm test`, `npm run typecheck` and `npm run build` pass; report actual asset audit and browser results rather than treating a passing type check as proof of rights or question quality.

## Complexity Tracking

No constitution violations or additional architectural layers are proposed.
