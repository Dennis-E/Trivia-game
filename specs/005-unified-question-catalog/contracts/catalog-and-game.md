# Contract: Catalog, Review and Game Selection

## Contributor-facing catalog

- One documented local authoritative catalog holds bilingual categories, five level-specific concepts, complete candidate cards and canonical fields; `catalog.ts` and `imported.ts` must not remain independent authoritative runtime inputs.
- A field has a stable ID and curated duplicate identity, hint/solution and accepted variants in both languages, relevant sources and applicable fact/truth, plus review evidence. Contributors can trace every legacy ID to a canonical record or explicit disposition and can see why a field is excluded.
- Approval requires recorded factual/source, EN/LV, age/suitability, duplicate and reuse checks against the substantive content. Edits or expiry invalidate approval. No test-generated labels or URL syntax may be represented as factual or rights review.
- Each category has five distinct concepts, ≥2 non-overlapping complete ten-field candidates at each level, ≥100 distinct approved fields and ≥20 teen-relevant approved fields; the release gate is ≥15 eligible categories and ≥1,500 distinct approved fields.

## Selection contract

**Input**: Validated catalog, current date for freshness and an injectable random source; no persistent history or network.

**Output**: Six distinct eligible category labels, five difficulty labels and exactly 30 complete cards (one per category/level), each with ten distinct approved fields compatible with its concept. Card IDs, field IDs and canonical underlying-question keys are unique across the snapshot. All eligible categories and candidate cards are reachable; selection does not mutate the source catalog.

**Failures**: Fewer than six eligible categories, invalid random input or an internally inconsistent selected wall produces a descriptive bilingual user-visible failure. Contributor-facing diagnostics identify excluded records and reasons. There is no success-shaped fallback, generated filler or automatic approval.

**Counting**: Six to fourteen eligible categories can support an in-progress runtime selection, but do not pass release acceptance. At release, ≥15 categories and ≥1,500 independently reviewed unique fields must pass, in addition to per-category requirements.

## Game UI and behavior

- The existing board renders only the selected six categories and 30 cards; category draw is automatic. Each category's five prompts test distinct concepts. Selecting a field immediately opens the existing bilingual answer dialog with variants, optional facts, correct/wrong actions and sources.
- Card data is stable during the game, including resize, field review and rematch transition. Existing scoring, turns, three rounds, color, result, arena, focus, fullscreen and minimum viewport requirements remain unchanged.
- Gameplay is offline; sources are opened only by explicit player action. No previous game, previous question selection or age data is read, written or removed. Repeats between independent games remain possible.

## Validation boundary

Structural validation, curated duplicate keys and deterministic selection tests detect known invalid data but do not establish factual truth, semantic distinctness, reuse permission, translation quality or real-world difficulty. Each requires actual documented human review; browser layout must be measured against rendered content.
