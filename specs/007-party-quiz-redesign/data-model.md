# Data Model: Party Quiz Redesign

## Existing game entities

The existing `GameState`, `Party`, `CardState`, and `FieldResult` remain the canonical game model. Existing scoring and card selection rules remain authoritative.

### Game session

| Field | Meaning and constraints |
|---|---|
| `revision` | Nonnegative safe integer incremented by each accepted game action; used to reject stale or repeated actions. |
| `mode` | Existing round-robin mode. No new scoring mode is introduced. |
| `parties` | 2–10 uniquely identified individuals or teams with nonempty names, nonnegative banked scores, and unique in-game colors. Existing player/member identity rules remain. |
| `cardIds` | Exactly 30 distinct selected card IDs. |
| `usedCards` | Ordered unique subset of selected card IDs; its length is consistent with the game choice and current active card. |
| `choice` | Nonnegative integer representing progress through the three rounds and party order. |
| `phase` | `wall`, `select`, `selected`, `revealed`, `summary`, or `finished`; `selected` is the new clue-selected-but-answer-hidden state. |
| `card` | Null on the wall/finished views; otherwise the current card, its ten unique field IDs, results, current party, active parties, and provisional points. |

### Card state

| Field | Meaning and constraints |
|---|---|
| `cardId` | Must match the last selected/used card. |
| `fields` | Ten unique field IDs, each belonging to the selected card. |
| `usedFields` | Unique subset of `fields`; each has exactly one result. |
| `results` | Map from used field ID to correct party, incorrect, or legacy unknown outcome. Correct outcomes reference an existing party; incorrect/unknown outcomes do not assign an owner. |
| `selectedField` | Null in `select` and `summary`; one unused field in `selected` and `revealed`. |
| `active` | Unique subset of party IDs still active on this card. |
| `current` | A party in `active` while the card is accepting answers. |
| `provisional` | Nonnegative integer per party. Inactive parties have zero provisional points; active card completion banks remaining provisional points once. |

## State transitions

| Current phase | Accepted action | Next phase | Notes |
|---|---|---|---|
| `wall` | Choose an available card | `select` | Existing card and turn rules. |
| `select` | Select an unused field | `selected` | Store field ID; do not expose answer, variants, or sources. |
| `selected` | Return to field selection | `select` | Clear the pending field; no score, turn, or result changes. |
| `selected` | Explicitly reveal answer | `revealed` | Preserve field selection; show answer and manual judgment actions. |
| `revealed` | Judge correct or wrong | `select` or `summary` | Existing one-time scoring, elimination, and card-finish rules. |
| `select` | Pass and bank | `select` or `summary` | Existing banking and elimination rules. |
| `summary` | Continue | `wall` or `finished` | Existing three-round completion rules. |

Every action validates the expected revision. A selected-but-unrevealed field survives refresh without becoming judged. Visual preview, language changes, and dialog open/close are presentation actions and do not increment game revision.

## Session envelope

A single versioned envelope in the current tab's session storage contains:

| Field | Meaning |
|---|---|
| `version` | Positive integer for the serialized envelope schema. |
| `game` | Validated `GameState` above. |
| `content` | The exact validated 30-card wall selected for this game, including its categories, difficulty labels, fields, answers, and sources. Every `game.cardIds` entry must resolve to one wall card, and the active card's field IDs must belong to that card. |
| `language` | `en`, `lv`, or `both`; defaults to `both` for absent legacy preference. |

The wall snapshot ensures reload restores the exact random category and alternative-card draw rather than silently drawing a different wall. The envelope is one application-owned namespaced key; no unrelated keys are read, written, or removed. Storage is an optional recovery aid: the in-memory game remains playable if a browser denies storage access or a write fails. A visible warning must distinguish that degraded mode from a successfully saved session.

Restoration verifies JSON structure, version, values, references, and game invariants before use. Known compatible older save formats may be migrated without awarding points or changing completed results. Malformed, unsupported, or inconsistent data is not partially restored or silently erased; the group receives an error and chooses whether to start a new game. Confirmed reset replaces/removes only the app-owned session key.

## Language preference

`LanguagePreference` is one of `en`, `lv`, or `both`. Both is the default. When only one language is selected, hide the other visual text while preserving the visible text's correct language metadata. In Both mode, render both language versions with their respective language metadata. Flags remain decorative only.

## Content evidence

The question bank and image provenance are not changed by this UX redesign. The content status remains independently documented: existing factual/translation review and difficulty calibration are incomplete, and the 100-picture-question goal is unmet. A UX release can proceed, but claims of content completion and distribution of any new image assets remain subject to the evidence gates in the feature specification.
