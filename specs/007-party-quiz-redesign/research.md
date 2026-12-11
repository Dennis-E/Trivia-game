# Research: Party Quiz Redesign

## Browser session persistence

**Decision**: Use one namespaced `sessionStorage` entry for the current tab's versioned game session and language preference. Continue the game in memory if browser storage is inaccessible or a write fails, but show an explicit bilingual warning that refresh recovery is unavailable. Never use `localStorage`, URL state, IndexedDB, or a remote store for game progress.

**Rationale**: The product requires same-tab refresh recovery but no permanent game history. `sessionStorage` is partitioned by origin and top-level browsing context, survives reloads, and normally ends with the tab's page session. Accessing storage and writing data can throw, so persistence must be treated as best-effort, not a prerequisite to play. The game state is small; quota is not a capacity target, but write exceptions still need handling.

**Validation and recovery**: Treat stored strings as untrusted input. Parse in a guarded operation; verify the schema version, required fields, enum values, numeric bounds, party/card/field references, and cross-field state invariants before restoring. Keep the current schema version explicit and migrate only known compatible earlier versions. On malformed, unsupported, or inconsistent data, show a clear error and require the player to choose a new game; do not silently restore a partial state or erase the saved entry as a side effect of reading it. A confirmed new-game action may replace only this application's session key.

**Tab semantics**: Storage is associated with a tab, not synchronized across tabs. A newly opened page has a new session, while a page opened with an `opener` can begin with a copy of the opener's session storage; duplicated-tab behavior can vary. Treat any restored copy as an independent snapshot and validate it. Do not imply live cross-tab collaboration or guarantee that opening/duplicating another tab starts empty.

**Sources**:

- MDN, [Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage): per-origin and top-level browsing-context storage; page-session lifetime and reload behavior; opener copy behavior.
- WHATWG HTML Standard, [Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html): storage areas are separate per top-level browsing context; storage operations can fail, including quota or policy failures.
- MDN, [Using the Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API): use `getItem`/`setItem`, handle unavailable storage, and test access with guarded operations.
- MDN, [Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria): browser storage quotas differ; session storage has a small per-origin limit and quota failures should be caught.

## Existing project constraints

**Decision**: Retain the existing TypeScript/browser-DOM architecture, Vite build, Node built-in test runner, and current dependency set. Add no external service or UI test dependency during planning.

**Rationale**: `package.json` already supplies `npm test`, `npm run typecheck`, and `npm run build`. The repository includes pure game transition functions and validated serialization in `src/game/storage.ts`; the UI currently does not call persistence. The existing game uses a `revealed` phase immediately after clue selection, so the UX change requires a distinct selected-but-unrevealed state and a separate reveal action. Existing DOM-built dialogs are inconsistent; the contract standardizes modality and focus behavior.

**Alternatives considered**:

- A new framework or component architecture: not justified for the requested product changes and would expand scope.
- `localStorage` or a remote save: rejected because it creates durable/shared history outside the requested tab-session boundary.
- Keeping immediate reveal: rejected because it defeats the explicit answer-commitment step in the feature requirements.
- Hiding all content under small viewport thresholds: rejected because responsive access is a P0 requirement.

**Selected-wall restoration**: Persist the exact selected wall in the versioned session envelope alongside game state. The current game stores card IDs but the startup path randomly selects a new wall; restoring only the game would therefore risk pairing saved progress with a different alternative card or category draw. Validate the snapshot and all game-to-wall card/field references before rendering it. Re-resolving IDs against a newly selected random wall was rejected because it cannot guarantee the original selection; a new catalog reconstruction path is unnecessary. One representative selected wall serialized to 72,282 UTF-16 code units during planning. This is small relative to usual Web Storage quotas, but storage availability and limits vary, so every write remains best-effort.

## Content and release boundary

**Decision**: Ship UX improvements independently of unmet editorial targets, while preserving accurate contributor-facing status and blocking unsupported content claims or additions.

**Rationale**: The clarification recorded in the spec explicitly separates UX release from content verification. The current documented status is 1,117 fields, 29 picture fields, incomplete independent factual and translation review, and incompletely calibrated difficulty stars. The 100-image-question goal and asset-specific reuse evidence remain gates for claiming or distributing that content, not a reason to block unrelated responsive and interaction improvements.

**Alternatives considered**:

- Hold the entire redesign until all content audits are complete: rejected by the user's clarification.
- Mark incomplete content as approved or fill counts with unverified material: prohibited by the specification.
