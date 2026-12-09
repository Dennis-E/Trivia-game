# Data Model: Unified Question Catalog

## Catalog

- One authoritative local document contains categories, the five difficulty labels, concepts, complete card candidates, canonical fields, source references, review records and legacy-ID dispositions.
- IDs are explicit nonempty stable strings, not derived from current array order or difficulty. Referential integrity and uniqueness are validated; edits must not accidentally change identity.
- Existing 300 original and 257 imported IDs require individual mapping/disposition. The 23 copied filler appearances point to existing IDs and do not create new fields.

## Category

- Stable ID; complete English and Latvian names; five ordered concept/level associations; candidate cards; editorial eligibility status.
- Eligible for selection only if all five positions pass concept and candidate rules, at least 100 distinct approved fields are represented, and at least 20 distinct approved fields are reviewed as relevant and suitable for ages 13–18.
- The release inventory needs at least 15 eligible categories; runtime selection needs at least six.

## Concept and Card

- **Concept**: Stable ID and bilingual common question, category, difficulty and editorial description of what fact is tested. The five concepts within a category are meaningfully distinct, including inversions and paraphrases; human review is required.
- **Card**: Stable ID, category/concept/level association, type (`open` or `true-false`) and exactly ten ordered references to approved fields. A position has at least two selectable cards with disjoint field IDs and underlying-question keys.
- Cards retain their own bilingual prompt: existing alternatives can phrase the same concept differently or ask it in reverse. A historical prompt changed before migration is retained separately as `legacyPrompt`; it is not the active prompt. Card prompts are part of the approval binding.
- A source field can be referenced by multiple candidate cards only where this does not violate uniqueness of a selected game; reused references count once. The initial curation should prefer disjoint candidate sets for transparent variety.

## Field

- Stable field ID; curated canonical underlying-question/duplicate key; bilingual hint and solution; bilingual accepted variants; source references; optional bilingual fact; optional time scope; and `truth` where the containing card is true/false.
- Each field belongs to a compatible concept. All hints/answers, variants and facts must be complete, accurate and understandable in English and Latvian; each factual claim has a relevant supporting source.
- Different languages, alternate wordings and inversions of the same fact use the same duplicate key and count once. Shared subjects or answers are not automatically duplicates if the tested facts differ; review resolves uncertainty.

## Source and Review

- **Source reference**: URL, relevant claim/answer, access/review date, attribution and documented reuse basis for any reused content. A syntactically valid URL is not sufficient evidence.
- **Review record**: Field ID, reviewer identifier/role and date; explicit pass/fail/needs-review decisions and evidence for factual claims and variants, source relevance, EN/LV equivalence, readability, age suitability, duplicate identity and reuse rights; teen-relevance flag; scope and expiry/recheck date when needed; canonical content binding.
- States: `draft`/`needs-review` → `approved` only after all required checks; substantive content change, expired recheck date, invalid evidence or a failed check → `needs-review`/`rejected`. Record the reason and preserve traceability; no automatic approval.
- Canonical binding covers the actual prompt and field contents, variants, sources, type/truth/fact, category/concept, teen classification and time scope. A deterministic audit must detect any change that would make the recorded review stale.

## Legacy disposition

- Each old field ID maps to an unchanged canonical ID, a reviewed replacement/merge, or an explicitly recorded excluded/unresolved disposition. Preserve old text/meaning and provenance when changed. Reused filler IDs are references, not extra canonical records.
- Existing browser save contents are outside migration scope and are never read, modified or deleted by runtime.

## Volatile game selection

- Six unique eligible categories, their labels and 30 unique complete cards form an immutable selected-wall snapshot for a game. `GameState.cardIds` references these card IDs; selected content stays in memory for every transition and answer review.
- Exactly ten unique fields per card; no repeated field or underlying-question key across the selected wall. No game or question-history data is persisted.
- If an eligible category becomes unavailable for a later game, exclude it with diagnostics; fewer than six eligible categories produces a visible error. The current game keeps its selected snapshot.
