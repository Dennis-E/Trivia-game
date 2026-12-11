# Feature Specification: Party Quiz Redesign

**Feature Branch**: Not created

**Created**: 2026-12-11

**Status**: Draft

**Input**: Redesign the trivia party-game experience for responsive access, clear onboarding and play instructions, understandable scoring, session recovery, consistent accessibility, language choice, and transparent content quality.

## Clarifications

### Session 2026-12-11

- Q: Should the redesigned game be allowed to ship while content goals remain unmet, provided the game clearly reports those gaps and does not claim the content is verified? → A: Yes. The UX redesign may ship independently; unmet content and review gates must remain explicit, and unsupported content claims or additions remain blocked.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Start a game on any screen (Priority: P1)

A group opens the game, understands that it is a 2–10 player trivia game, enters player names, chooses individual or team play, and can begin on a phone, tablet, or shared display. The interface adapts to the available screen rather than blocking play below one fixed landscape size.

**Why this priority**: A group cannot benefit from the game if its device is rejected or the first screen does not explain how to get started.

**Independent Test**: Complete setup and reach the game board at 320px and 390px portrait widths, tablet dimensions, and 1280 × 720 landscape. Verify player entry, mode choices, and team naming without horizontal page overflow or clipped essential controls.

**Acceptance Scenarios**:

1. **Given** a supported browser at 320px wide, **When** a new group opens the game, **Then** the app remains usable and presents its setup instead of hiding it behind a minimum-size warning.
2. **Given** two to ten players, **When** names are entered, **Then** international names do not fail validation solely because they exceed a fixed pixel width, and long names wrap without obscuring controls.
3. **Given** a valid player list, **When** the group chooses individual or a valid team count, **Then** the next step and any team-naming action are clear and reachable by keyboard and touch.
4. **Given** a first-time group, **When** setup is shown, **Then** a concise title and description explain the game and player range, and the layout uses the available space intentionally.

---

### User Story 2 - Play and score with confidence (Priority: P1)

Players see whose turn it is, read the selected clue, agree on and say an answer, and explicitly reveal the official answer before the group judges it. They can understand which points are secure and which remain at risk, and see clear feedback after each judgment.

**Why this priority**: The game’s main value is a fair, understandable quiz loop; its interaction should not depend on players discovering unwritten rules.

**Independent Test**: Play a card through clue selection, answer commitment, reveal, correct and wrong judgments, and passing. Verify the answer remains hidden until reveal and that current party, banked points, at-risk points, and next-turn feedback match the existing rules.

**Acceptance Scenarios**:

1. **Given** an active card, **When** a player selects an unanswered clue, **Then** the clue is shown without revealing its solution, variants, or sources.
2. **Given** the clue is selected, **When** players have said their answer and choose to reveal, **Then** the official answer, accepted variants, and available sources become visible with the group’s correct/wrong judgment actions.
3. **Given** a correct or wrong judgment, **When** the game advances, **Then** the score distinguishes banked points from points at risk on the active card, and accessible feedback identifies the outcome and next active party or card/round end.
4. **Given** a pass or incorrect judgment, **When** the action is applied, **Then** the existing banking, loss, elimination, and turn rules are preserved and explained where the action is offered.
5. **Given** a reveal or judgment is pending, **When** a player attempts to close or escape the dialog, **Then** the action cannot silently discard a pending judgment; an explicit safe return or completion action is available.

---

### User Story 3 - Resume an interrupted game (Priority: P1)

A group can refresh the current tab and continue a game without losing its score, selected card, answer state, or turn. They can deliberately start over after confirming that the active game will be discarded.

**Why this priority**: A multi-round group game is vulnerable to accidental refreshes, navigation, and browser interruptions.

**Independent Test**: Refresh in each game phase and compare the restored state with the state before refresh. Try a corrupted or incompatible saved game and verify a clear recovery path without silently overwriting it.

**Acceptance Scenarios**:

1. **Given** a valid in-progress game, **When** the current tab is refreshed, **Then** the same parties, scores, card, used fields, phase, and active party are restored.
2. **Given** a game saved before a judgment, **When** it is restored, **Then** the answer is not treated as judged and no points are awarded twice.
3. **Given** saved game data that is invalid or incompatible, **When** the game opens, **Then** the group receives an understandable error and a deliberate new-game option; no misleading game state is shown.
4. **Given** an active game, **When** a player chooses to start a new one, **Then** the game asks for confirmation before discarding the active session.
5. **Given** the group closes its browser session, **When** it later starts a new session, **Then** no account, remote save, leaderboard, or permanent personal game history is implied.

---

### User Story 4 - Use the game accessibly in either language (Priority: P1)

Players choose English, Latvian, or both languages. Dialogs and controls work consistently with keyboard, touch, and assistive technology; language is communicated by text and language metadata, not flags alone.

**Why this priority**: Groups should be able to follow the game in their preferred language and complete every interaction regardless of input method.

**Independent Test**: Use setup, board, clue, answer, review, and result views in all three language modes. Complete each dialog with keyboard only and verify focus entry, containment, dismissal rules, and return.

**Acceptance Scenarios**:

1. **Given** a new game, **When** the language preference is offered, **Then** English, Latvian, and Both are available, with Both selected by default.
2. **Given** a selected language mode, **When** game labels and instructions are displayed, **Then** the requested language content appears consistently and each displayed language is correctly identified to assistive technology.
3. **Given** any modal dialog, **When** it opens, **Then** it is announced as a dialog, focus moves inside it and remains contained, and closing or completing it returns focus to the triggering control.
4. **Given** a dismissible dialog, **When** Escape is pressed, **Then** it closes safely and returns focus; pending judgment dialogs cannot be dismissed in a way that loses the pending action.
5. **Given** a keyboard or touch user, **When** they operate the game, **Then** all essential actions remain visible, named, and operable with a visible focus indicator and usable target size.

---

### User Story 5 - Understand content confidence (Priority: P2)

Players and contributors are not led to mistake draft content or uncalibrated difficulty labels for independently verified material. Release owners can see which content goals and evidence remain outstanding.

**Why this priority**: Factual, translation, image-rights, and difficulty issues can undermine trust even when the interface works correctly.

**Independent Test**: Review the documented inventory, a sample of question sources and translations, the star-level descriptions, and every image provenance record. Confirm the release report distinguishes completed evidence from unresolved gates.

**Acceptance Scenarios**:

1. **Given** a content status report, **When** current progress is summarized, **Then** it accurately reports the current field and picture-question counts and identifies incomplete source, fact, translation, rights, and difficulty review.
2. **Given** an image is distributed, **When** its reuse evidence is checked, **Then** its specific source, creator, reuse basis, attribution, modifications, and applicable third-party rights are supported by evidence; unknown or incompatible rights block distribution.
3. **Given** a claim, accepted answer, or translation, **When** it is marked reviewed, **Then** the supporting evidence relates to that specific content rather than merely to a general topic or URL.
4. **Given** a claim that the picture-question target is met, **When** the inventory is counted, **Then** it contains at least 100 distinct playable picture questions across five visual concepts with at least 20 in each; otherwise the report identifies the target as unmet.
5. **Given** difficulty stars, **When** they are presented as difficulty ratings, **Then** each level has an evidence-based, representative difficulty standard; otherwise the report does not imply that difficulty has been calibrated.
6. **Given** content goals or review gates remain unmet, **When** the UX redesign is released, **Then** the outstanding status is reported accurately and no unsupported content claims or additions are included.

### Edge Cases

- At 320px wide, bilingual Both mode and long category or clue text may require vertical scrolling; horizontal page overflow and inaccessible essential controls remain unacceptable.
- Long or non-Latin player and team names must wrap correctly and must not overlap avatars, points, or controls.
- A language preference change while a dialog is open must not alter game state or reveal an answer.
- A selected clue may be revisited before reveal; returning to the clue must preserve the turn, score, and selected field.
- If an answer dialog is interrupted by refresh, restore the same pending phase without scoring it or exposing unavailable content.
- A judgment action must be processed at most once, including when a refresh or repeated input occurs near the action.
- If the next party is eliminated or the card ends after a judgment or pass, feedback must describe the actual next state rather than a nonexistent turn.
- A session save failure or invalid stored state must be reported; the application must not claim that progress was saved when it was not.
- Missing image files must not make their associated text clue unplayable; no unrelated image may be silently substituted.
- Shared or tied placements must retain the existing ranking behavior and remain legible for up to ten parties.
- The existing three-round rules, random category selection, card alternatives, accepted-answer handling, and scoring behavior remain intact except for the explicit reveal interaction and clearer presentation.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The game MUST remain usable at viewport widths from 320 CSS pixels and MUST adapt setup, team setup, board, question, score, dialog, and result views to portrait and landscape layouts.
- **FR-002**: At supported viewport sizes, the game MUST NOT require horizontal page scrolling or hide all gameplay behind a fixed minimum-size gate; vertical scrolling MAY be used to keep content readable.
- **FR-003**: The game MUST present a clear trivia-game title and a concise description identifying the 2–10 player format and the next setup action.
- **FR-004**: Player and team names MUST NOT be rejected based on a fixed rendered-pixel width. Names MUST remain readable through wrapping or reflow and MUST NOT obscure other content.
- **FR-005**: Players MUST be able to enter two to ten players, choose individual play or a valid team count, and understand the team-naming step using keyboard or touch.
- **FR-006**: The game MUST offer English, Latvian, and Both language modes, default to Both, and apply the chosen mode consistently to interface labels and instructions.
- **FR-007**: Language MUST be conveyed through accessible text and correct language identification; flags MUST NOT be the sole language indicator.
- **FR-008**: Selecting an unanswered clue MUST NOT reveal its solution, variants, or sources. A separate explicit reveal action MUST be required.
- **FR-009**: Before revealing an answer, the game MUST provide a concise bilingual instruction to agree on and say the answer aloud. Manual group judgment MUST remain the scoring method.
- **FR-010**: Correct, wrong, and pass actions MUST explain their score and turn consequences where offered and MUST preserve the existing game rules.
- **FR-011**: The score presentation MUST distinguish banked points from points at risk on the active card and MUST not present provisional points as permanently earned.
- **FR-012**: After each judgment, the game MUST provide perceivable feedback identifying the outcome, next active party, and any card or round completion, without requiring players to infer it from a changed score alone.
- **FR-013**: Valid in-progress game state MUST be recoverable after refreshing the same browser tab, preserving parties, scores, turns, card and field usage, and pending actions without duplicate scoring.
- **FR-014**: Invalid or incompatible saved state MUST be reported with a safe recovery path; it MUST NOT silently be treated as a valid new or restored game.
- **FR-015**: Starting a new game while one is active MUST require confirmation before the active session is discarded.
- **FR-016**: Game progress MUST remain local to the current browser session; the feature MUST NOT introduce accounts, remote game-state storage, leaderboards, or permanent game history.
- **FR-017**: Saving or resetting a game MUST NOT overwrite or delete unrelated browser data.
- **FR-018**: All dialogs MUST expose dialog semantics, move focus inside on opening, contain keyboard focus while modal, and return focus to the triggering control when closed or completed.
- **FR-019**: Dismissible dialogs MUST support safe keyboard dismissal. A pending answer judgment MUST NOT be silently discarded by Escape, backdrop interaction, or another incidental action.
- **FR-020**: All essential actions MUST have accessible names, visible keyboard focus, sufficient contrast, and touch targets usable on small screens.
- **FR-021**: The content status report MUST state the verified current counts and compare them with documented goals. It MUST identify incomplete factual, source, translation, image-rights, and difficulty review without presenting draft material as approved.
- **FR-022**: The 100-picture-question goal, per-image reuse evidence, source relevance, translation review, and difficulty calibration MUST be treated as explicit gates for the related content and claims. Unmet gates MUST NOT by themselves block release of the UX redesign, provided their status is reported accurately. The game MUST NOT add invented questions, translations, factual claims, or rights metadata merely to satisfy counts.
- **FR-023**: A claim that the picture-question target is met MUST be supported by at least 100 distinct playable questions across five visual concepts, with at least 20 questions per concept, consistent with the existing picture-clue specification.
- **FR-024**: An image without evidence of compatible reuse rights MUST NOT be distributed. A general source-page statement or structurally complete metadata MUST NOT be represented as proof of individual image permission.
- **FR-025**: Existing categories, three-round play, random selection, alternative cards, accepted answers, answer sources, and ranking rules MUST remain available unless a requirement above explicitly changes their presentation or reveal interaction.

### Key Entities *(include if feature involves data)*

- **Player and party**: A named individual or team, its members, and its game identity.
- **Game session**: The current parties, scores, round, selected cards, used fields, active party, and pending phase that can be resumed within the current browser session.
- **Language preference**: The selected English, Latvian, or Both presentation mode.
- **Question and answer state**: The clue, revealed answer and sources, judgment, resulting score changes, and turn transition.
- **Content evidence**: Review status and supporting evidence for factual claims, sources, translations, difficulty, and image reuse rights.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Setup, board, active question, dialog, and result views are usable at 320px, 390px, tablet dimensions, and 1280 × 720 without horizontal page overflow or clipped essential controls.
- **SC-002**: In first-use testing, at least 9 of 10 participants can enter two players and reach a playable board within 60 seconds without assistance.
- **SC-003**: In all tested answer flows, clue selection reveals no solution; the explicit reveal, correct/wrong judgment, pass, provisional-point loss, next turn, and card completion match the stated rules.
- **SC-004**: In all tested refresh points during an active game, the restored state matches the pre-refresh parties, score, turn, card, and pending phase, and no score is applied twice.
- **SC-005**: Every dialog can be completed using keyboard only; focus enters and remains in modal dialogs, pending judgments cannot be accidentally discarded, and focus returns appropriately afterward.
- **SC-006**: English, Latvian, and Both modes display the intended language content across setup and gameplay, including long names and long bilingual clues.
- **SC-007**: The content status report accurately identifies current counts and every unresolved release gate; no unverified content or image rights are represented as approved.
- **SC-008**: The picture-question target is reported as achieved only after the documented count and distribution threshold is verified; otherwise it remains explicitly unmet.

## Assumptions

- A browser tab session is the intended retention boundary: refreshing the same tab restores a game, while ending the browser session does not create permanent history.
- Both languages remains the default because the existing game is designed for mixed English/Latvian groups; players may choose one language for less visual duplication.
- Vertical scrolling on narrow screens is preferable to shrinking text or hiding gameplay; shared displays may retain a denser landscape arrangement.
- Manual judgment remains appropriate for spoken answers. The feature clarifies when answers are revealed but does not attempt speech recognition or automatic grading.
- Existing score, pass, elimination, card-completion, three-round, and ranking rules remain authoritative.
- The documented inventory and review status are a starting baseline, not a claim that content has since been independently verified.
- The repository's documented baseline on 2026-12-11 is 1,117 fields and 29 picture fields; independent factual and translation review is incomplete, and difficulty stars are not fully calibrated.
- The 100-picture-question target and evidence requirements gate claims of completion and distribution of affected additions, but do not prevent shipping the UX redesign with the gaps accurately disclosed.
- Independent factual, translation, rights, and difficulty reviews may require contributors or subject-matter reviewers beyond the implementation agent.
