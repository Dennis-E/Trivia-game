# Research: Unified Question Catalog

The sources below include repository evidence and exploratory research already listed in [spec.md](spec.md). The design choices do not certify any individual question.

## R1 — One source and safe migration

**Decision**: Move current and newly authored records into one explicit local catalog, proposed as `src/content/bank.json`, including canonical content and its review/provenance records. Derive the playable view from it.

**Rationale**: `catalog.ts` currently generates 300 fields from ordered data, while `imported.ts` holds 257 imported fields. Completion of three short imports reuses 23 original fields. Generated IDs depend on original ordering and difficulty, so migration must materialize exact existing IDs, values and dispositions before changing positions or deduplicating. Maintain the reviewed old-ID mapping and quarantine unreviewed or conflicted records.

**Alternatives considered**: Two hand-maintained sources remain inconsistent; storing review in a second independently edited inventory risks stale approval. A database or hosted content service is unnecessary for offline play and this scale.

## R2 — Field review and freshness

**Decision**: Store a per-field review record with evidence for each required check and an approval bound to the reviewed substantive content. Any change in question, language, answer/variants, sources, truth/fact, category/concept or freshness invalidates approval. Time-sensitive material requires an explicit ISO recheck/expiry date; use an offline UTC date comparison and quarantine expired or invalid records.

**Rationale**: URL syntax, timestamps and review labels alone cannot prove factual correctness, linguistic equivalence or reuse permission. A build/review audit can compare a deterministic digest or equivalent exact snapshot of all reviewed substantive content; implementation must define one canonical representation and test changes to every included property. Human reviewers must actually consult sources and document their assessment.

**Alternatives considered**: Automatically approving on import or source availability misrepresents review. A live network check at game startup violates offline play. An unrestricted free-text recheck condition cannot reliably identify expiry offline.

## R3 — Existing field, card and concept identities

**Decision**: Explicit persistent IDs for category, concept, card and field; preserve existing field IDs where meaning remains unchanged. Keep provenance mappings for merged or rejected records. Give each reviewed underlying question a curated canonical duplicate key independent of language, wording, inversion and card position.

**Rationale**: The current prompt-text mapping is fragile, existing field IDs encode historical order/level, and copied filler appears in more than one candidate. A reviewed duplicate key catches known cross-card/cross-category repeats, but does not automatically discover semantic equivalence: reviewers must compare actual claims and maintain decisions.

**Alternatives considered**: New labels or exact-string comparison cannot prove distinct concepts; treating every duplicated ID as a new question inflates counts. Regenerating IDs from a reordered array breaks provenance.

## R4 — Eligibility and selection

**Decision**: Keep complete, explicitly identified candidate cards in the catalog: five distinct concepts per category, ≥2 cards of ten mutually distinct approved fields per position, with disjoint sets for the required alternatives. Shuffle eligible categories and take six; independently shuffle eligible candidates at each position. Derive a `Content`-shaped six-category, 30-card snapshot for the current game.

**Rationale**: This preserves the existing wall renderer and fixed 30-card game invariant while giving every eligible category and card nonzero probability. Explicit complete cards simplify stable identity, offline review, exhaustive layout checks and preservation of question/field relationships. An eligible category has ≥20 reviewed teen-relevant fields across its five concepts. Runtime requires at least six eligible categories; release additionally requires ≥15 categories and ≥1,500 approved distinct fields.

**Alternatives considered**: Sampling arbitrary ten-field combinations produces many implicit layouts and ambiguous card identity for little benefit at this stage. Fixed six categories violate the feature; loading the whole catalog into the board would violate the 6-by-5 layout. Filling gaps from unrelated concepts fabricates invalid cards.

## R5 — Replays and legacy storage

**Decision**: Select afresh in memory for each new game and rematch. Do not read, overwrite or delete old storage and do not save previous selections. Preserve existing legacy-storage tests independently from the runtime; adjust static resolver behavior/tests if its documented contract changes.

**Rationale**: This follows the earlier explicit no-save requirement. Different selections are possible, but repeat-free independent games cannot be guaranteed with finite content and no saved history. Existing game transitions require 30 card IDs, ten fields for each chosen card and no category list in `GameState`.

**Alternatives considered**: Persisting question history contradicts the specified fresh-game behavior; claiming repeats cannot occur would be misleading.

## R6 — Sources, teenage interests and rights

**Decision**: Use the specification's accessible Latvian National Library, Latvian National Museum of Natural History, NASA, ESA, Strong Museum, NRICH and other topic leads to research specific claims. Each playable field must cite evidence supporting its own answer; original phrasing or explicit reuse permission and attribution must be documented. At least 20 fields in each category must be independently reviewed as relevant and suitable for ages 13–18, within family play.

**Rationale**: The prior research provides topic inspiration, not verification of 1,500 answers or translations. Popular culture and modern technology require scoped, non-stereotyped, age-appropriate questions; time-sensitive claims need expiry. Some previously discovered pages were inaccessible during specification and must be checked before being cited as evidence.

**Alternatives considered**: Bulk copying quiz questions or assuming an institutional overview supports every individual fact fails factual and reuse review. A separate youth mode and age profiles were not requested.

## R7 — Automated and human validation

**Decision**: Validate source structure, IDs, category eligibility, review freshness, curated duplicate keys, 20-field minimum and complete/disjoint cards automatically. Check all category/position candidate pairs, seed at least 100 complete walls and exercise every eligible option via deterministic random inputs. Separately conduct documented field-by-field factual, translation, rights and age checks and actual browser measurements for every released card/popup.

**Rationale**: Automated checks prove measurable invariants, not truth, meaning, translation quality, licenses or visual fit. The existing 1280 × 720 arena constraints still apply to new category names and longer questions.

**Alternatives considered**: One randomized wall, spot-checked URLs, or labels asserted without supporting evidence cannot satisfy the full specification.
