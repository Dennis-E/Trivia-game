# Contract: Party Quiz User Experience

## Responsive access

- Setup, mode selection, team setup, board, active card, answer/review dialogs, and results remain operable from 320px-wide portrait through tablet and shared landscape displays.
- Narrow layouts reflow content into readable vertical or compact grids. The page has no horizontal overflow; vertical scrolling is allowed where needed.
- Names and bilingual clue text wrap rather than being rejected or clipped because of rendered width.
- Essential actions retain visible focus, accessible names, and touch-usable targets.

## Setup and language

- Setup clearly identifies a 2–10 player trivia game, the current step, and the next action.
- Individual play and only valid team counts remain available; team naming is explained when required.
- English, Latvian, and Both are selectable; Both is the default. The language preference remains in the current game session.
- Language flags are decorative. Text and language metadata identify each displayed language.

## Question and scoring flow

1. A player chooses an unused field.
2. The selected clue is shown without its answer, variants, or factual sources.
3. Players agree and say an answer; the interface offers an explicit reveal action and a safe return to field selection.
4. Reveal shows the answer, variants, facts, and sources; the group judges correct or wrong.
5. The interface communicates the score effect and next active party or card/round completion.

- Manual group judgment remains authoritative; no speech recognition or automatic grading.
- Banked and at-risk points are visibly distinct.
- Pass and wrong actions explain the existing consequence. Existing turns, banking, elimination, alternative cards, and three-round rules are preserved.
- An action cannot be accepted twice from a stale revision or duplicate activation.

## Dialog behavior

- Answer, review, picture, starter, result, and confirmation dialogs use dialog semantics and an accessible name.
- Opening a dialog moves focus inside; Tab and Shift+Tab remain within it; closing or completing returns focus to the trigger when it still exists.
- Escape is supported for safe, dismissible dialogs. The selected-but-unrevealed clue has an explicit return action. Once the answer is revealed, the judgment dialog cannot be dismissed by Escape, backdrop click, or incidental navigation; the group completes the judgment before play continues.
- Background page content is unavailable to keyboard and assistive-technology navigation while the dialog is modal.

## Session restore and recovery

- Refreshing the same tab restores a validated game snapshot and language preference without duplicate scoring.
- Session storage is optional. If access or writing fails, the game remains available in memory and shows a bilingual warning that refresh recovery is unavailable.
- Invalid, inconsistent, or unsupported saved data produces a visible error and an intentional recovery/new-game choice; do not silently treat it as a valid state or delete it on load.
- Confirming a new game affects only the application-owned session key. Local storage, unrelated storage keys, remote services, and permanent game history remain untouched.
- Tabs are not synchronized. A copied/opener-created session is an independent snapshot.

## Content status boundary

- Preserve the existing catalog and do not add questions, translations, factual assertions, or image rights records without evidence.
- Content documentation must report actual counts and incomplete factual, source, translation, rights, and difficulty review.
- Unmet content gates do not block the UX redesign release, but no unsupported completion, factual approval, translation approval, or image-reuse claim may be made.
