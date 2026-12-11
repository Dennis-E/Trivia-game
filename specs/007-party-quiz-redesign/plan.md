# Implementation Plan: Party Quiz Redesign

**Branch**: `007-party-quiz-redesign` | **Date**: 2026-12-11 | **Spec**: [spec.md](spec.md)

**Input**: [Feature specification](spec.md)

## Summary

Redesign the existing client-side trivia game for small and large screens, make answer reveal and scoring states explicit, add accessible language selection and modal behavior, and resume the active game after same-tab refresh. Retain the current question catalog, turn/scoring rules, three-round flow, and individual/team setup. The product decision allows the UX redesign to ship before content targets are met, while keeping content status and evidence gates explicit.

Implementation will extend the existing TypeScript/browser-DOM application and its validated game-state serialization. Use a single namespaced `sessionStorage` entry for the current tab's game, exact selected-wall snapshot, and language preference, with in-memory play and an explicit error if storage is unavailable. Reflow the board and question view at narrow widths instead of hiding the game. Do not add a server, dependency, persistent user history, or new trivia content.

## Technical Context

**Language/Version**: TypeScript 5.9; Node.js 24 for development and tests.

**Primary Dependencies**: Vite 7, native browser DOM and Web Storage APIs, Node.js built-in test runner. No new dependency planned.

**Storage**: Existing `src/game/storage.ts` validates and serializes game state but is not called by current bootstrap. Adapt it for a versioned session envelope in `sessionStorage`; do not access or modify `localStorage` or unrelated keys.

**Testing**: `npm test` (Node test runner), `npm run typecheck`, `npm run build`; browser verification for viewport layouts, focus behavior, language choice, and actual refresh/restore.

**Target Platform**: Current evergreen browsers serving the application over HTTP(S); responsive from 320 CSS px through tablet and 1280 × 720 landscape. The game has no backend.

**Project Type**: Single-project client-side web application.

**Performance Goals**: Preserve immediate-feeling local interactions and the existing catalog startup. No additional numeric latency target is specified; acceptance is based on the spec's setup-time and viewport outcomes.

**Constraints**: Keep game rules and content unchanged, aside from separating clue selection from answer reveal. Support 2–10 players. Keep the 100-picture-question, factual/source/translation, image-rights, and difficulty-review gaps explicit; these gates do not block the UX release. Handle storage access and quota errors without claiming progress was saved.

**Scale/Scope**: One local group of up to ten parties per game, 30 selected cards, ten fields per card, and the existing 1,117-field / 29-picture-field documented content baseline. There is no cross-tab synchronization or shared online play.

## Constitution Check

- **Before research**: `.specify/memory/constitution.md` contains only the unfilled template placeholders; it defines no adopted project principles or gates. No constitution violations can be inferred. Pass.
- **After design**: Reuse the current application, dependencies, game state transitions, and tests. Add no server, dependency, permanent history, or unrelated persistence. Content status remains explicit, and the UX release is independent of unmet content evidence gates. Pass.

## Project Structure

### Documentation (this feature)

```text
specs/007-party-quiz-redesign/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── party-quiz-ui.md
└── tasks.md              # created by /speckit-tasks
```

### Source Code

```text
src/
├── main.ts                # restore session, setup/new-game lifecycle
├── game/
│   ├── game.ts            # explicit select, reveal, judge transitions
│   ├── storage.ts         # validated versioned session persistence
│   └── types.ts           # phases, actions, session-related types
├── ui/
│   ├── arena.ts           # remove viewport gate
│   ├── dialog.ts          # shared modal focus and dismissal behavior
│   ├── game.ts            # responsive board, score, reveal and modal flows
│   ├── setup.ts           # responsive player/mode setup
│   └── text.ts            # English/Latvian/Both presentation
└── style.css              # responsive layouts and focus/touch affordances

tests/
├── catalog.test.js
├── content.test.js
├── game.test.js
├── persistence.test.js
└── setup.test.js

README.md                  # update play and resume behavior
docs/content-review.md     # preserve and clarify actual content/review gates
```

**Structure Decision**: Extend existing modules rather than introducing a framework or component layer. Keep game rules in `src/game/game.ts`, serialization checks in `src/game/storage.ts`, and render concerns in the current `src/ui/` modules. Use browser-level/manual checks for layout and focus because the project currently has no DOM testing dependency.

## Phase 0: Research

Resolve browser session-retention behavior and storage failure handling in [research.md](research.md). No open technology or product clarifications remain; user-selected constraints are recorded in [spec.md](spec.md).

## Phase 1: Design

- Define game phases, the language preference, versioned session envelope, and recovery rules in [data-model.md](data-model.md).
- Define responsive setup/game flows, explicit answer reveal, score communication, modal interactions, and storage-error behavior in [contracts/party-quiz-ui.md](contracts/party-quiz-ui.md).
- Provide test and browser verification scenarios in [quickstart.md](quickstart.md).
- Do not create or revise the question bank to meet the currently unmet picture-question target. Keep content review and rights evidence status visible and accurate.

## Implementation Sequence

1. Extend game actions and phase validation so selecting a clue is distinct from revealing its answer; provide a safe back-to-selection action and preserve one-time judgment.
2. Extend validated persistence for the selected/revealed phases, exact selected-wall snapshot, and language preference; integrate session restoration at startup and persist every successful game transition. Surface read/write failures and preserve in-memory play.
3. Implement language choice, shared bilingual rendering behavior, setup and new-game confirmation. Preserve individual/team rules and international player names.
4. Remove the arena size gate and create narrow-screen board and question layouts, responsive score tiles, dialogs, result display, and accessible keyboard/touch interactions.
5. Add focused game, persistence, setup, and UI tests where supported; follow the browser matrix and refresh scenarios in [quickstart.md](quickstart.md).
6. Update README and content status documentation. Report content-review gates as open where evidence is incomplete; do not make unsupported quality or licensing claims.

## Verification Gates

- Existing game and catalog behavior remains intact, including three rounds, turn order, pass, scoring, alternative cards, and text/picture questions.
- All essential views work at 320px, 390px, tablet size, and 1280 × 720 with no horizontal page overflow or clipped essential actions.
- Selecting a clue does not expose its answer; reveal, manual judgment, return, review, and focus behavior satisfy the UI contract.
- Refresh restores each supported phase once; invalid data and blocked/unavailable storage are surfaced without false save claims or mutation of unrelated storage.
- `npm test`, `npm run typecheck`, and `npm run build` pass. Participant usability outcomes and browser/accessibility checks are recorded rather than claimed without observation.
- UX release may proceed with unmet content gates only when their actual status is documented and no unsupported content claims or additions are introduced.

## Complexity Tracking

No constitution violations or additional architectural layers are proposed.
