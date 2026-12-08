# Data model

## Person and party

- Person: stable ID, nonempty name, distinguishable avatar. Two to ten people.
- Party: stable ID, display name, symbol, one or more member IDs, nonnegative secured points.
- Teams: at least two members each; all people assigned exactly once; sizes differ by at most one.

## Content

- Localized text: nonempty EN and LV strings in fixed order.
- Category and difficulty: stable IDs, localized names; exactly six and five respectively.
- Card: stable ID, category ID, difficulty ID, type, localized prompt and exactly ten fields.
- Field: globally unique ID, localized hint and solution; open answers include localized accepted variants; true/false fields carry a boolean. Each field has one or more documented source URLs supporting its solution; sources may be shared across fields. Optional facts must be complete and verified.
- Verification record: per field, record which source supports the answer, when the link was checked, and the outcome of independent fact and EN/LV meaning checks. Network access is needed only for verification or opening a source, never to continue play.
- The 30 category/difficulty pairs must be unique and exhaustive.

## Game and transitions

- Game: version, people, parties, answer mode, fixed randomized party order, zero-based card-choice index, used card IDs and phase.
- Card choice index identifies the choosing party by modulo party count and the round by integer division. Three times the party count choices complete the game.
- Card state: card ID, starter, current active party, active party set, per-party provisional points, consumed field IDs, selected field and phase.
- Phases: selecting field, awaiting true/false choice or open-answer reveal, awaiting open-answer judgment, card summary, wall and final result.
- Each committed transition increments a revision. The UI must dispatch with the revision captured when the action was offered; stale actions are rejected instead of skipping a party or duplicating a score.
- Correct scoring increments only the current party's provisional points. Wrong scoring clears only those points and deactivates the party. Pass transfers that party's provisional points once and deactivates it.
- Round-robin advances to the next active party after a correct answer; streak mode keeps the current party until pass or error. If the tenth field is judged, first apply that judgment, then bank each remaining active party once.
- A rejected action must not mutate state. Persist every committed phase, including reveal-before-judgment. Handle corrupt or unavailable storage explicitly.
