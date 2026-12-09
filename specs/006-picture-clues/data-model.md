# Data Model: Picture Clues

## Existing entities

`QuestionCatalog` remains the sole authoritative source of categories, concepts, cards and fields. Each category has five ordered concepts; a candidate card has ten field IDs. `CatalogField` contains a bilingual hint, solution and variants, factual source records, duplicate key and review status. The selected `AnswerField` is a runtime snapshot; factual sources are currently reduced to URLs. Existing fields without images must keep their current shape and review bindings.

## Optional image clue

Add an optional `image` on `CatalogField` and `AnswerField`, with a shared typed shape or an explicitly mapped runtime equivalent:

| Property | Meaning and validation |
|---|---|
| `asset` | Opaque local raster asset name under the dedicated image directory; reject traversal, external URLs, fragments and unsupported extensions. |
| `description` | Nonempty English and Latvian non-spoiling descriptions. The existing bilingual `hint` supplies the meaningful answerable alternative when the picture is unavailable. |
| `provenance` | Creator, image-specific source URL, licence or public-domain basis and supporting URL/evidence, required attribution text and modification statement. Distinguish no modification from missing information. |

Names are a design contract, not evidence that assets or field data already exist. Preserve provenance in the runtime image data so credits can be presented without network access; factual source links remain separate. Use explicit known values and meaningful statements such as `unknown creator` only when supported by the image source and compatible with the rights basis. A field without an image does not require these properties.

## Classification and selection

Picture fields belong to existing categories and compatible concepts. New ten-field `CatalogCard` alternatives preserve existing cards at the same position; visual topics can be distributed across categories. Each new field has a stable ID and curated nonempty duplicate key; factual comparison must detect semantic duplicates and inverse questions even when their labels differ. A road-sign field's hint/source must identify its country and meaning.

`selectCatalogWall` validates the catalog, randomly chooses six eligible categories and one complete candidate per position, then copies the optional image and provenance into its selected `AnswerField`. It must not mutate catalog values, alter category reachability or strip image data on true/false fields. Existing text-only fields are unchanged. The selected wall remains stable for the game.

## Validation and review

- When `image` is present, validate asset name, both descriptions, mandatory provenance fields and permitted HTTP(S) source/licence URLs; reject missing, malformed or unsupported data explicitly. Validate the selected-wall image structure as well.
- A separate offline audit checks that every referenced asset exists, can be decoded, matches the recorded asset/evidence and meets its individual licence terms. Structured fields and links alone cannot prove rights.
- Existing factual `draft` fields remain eligible under the current policy; `needs-review` and `rejected` behavior is unchanged. Every distributed image needs a verified rights basis regardless of factual review status.
- Bind image metadata to approved factual review when present, including changes to the image and associated descriptions and provenance. Do not change the serialized binding of a field without an image; a prior valid text-only approval must not become stale merely because the feature was added.
- Capture modifications and sufficient file identity/evidence to detect asset replacement; recheck rights and any approved review when image bytes or substantive metadata change.

## UI state

Image loading (`loading`, `loaded`, `failed`) and preview/credit dialog visibility are transient presentation state, not persisted game actions. A failed image produces an explicit bilingual status and leaves its field clue and select action available. Opening or closing a preview or credits does not change score, revision, selected field or turn; selecting a field follows the existing answer/judge transition.
