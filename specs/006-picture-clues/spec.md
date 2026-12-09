# Feature Specification: Picture Clues for Trivia

**Feature Branch**: Not specified

**Created**: 2026-12-09

**Status**: Draft

**Input**: Use pictures as question clues, including identifying people, explaining road signs, and recognising famous buildings and paintings. Research further creative visual quiz ideas and put them into the game.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Play with picture clues (Priority: P1)

Players see pictures on question fields and use them, together with a short clue, to identify the subject or answer a related question. Picture questions coexist with the current text questions, scoring and answer review.

**Why this priority**: Seeing and answering picture questions is the core new play experience.

**Independent Test**: Play a card containing pictures and a text-only card. Select a picture field, judge its answer, review it again, and verify that both cards follow the existing game rules.

**Acceptance Scenarios**:

1. **Given** a playable picture field, **When** its card opens, **Then** players can see a recognisable picture and the English and Latvian clues before selecting an answer.
2. **Given** an unanswered picture field, **When** a player selects it, **Then** the existing answer dialog shows the answer, accepted alternatives and sources, and the player can judge it as correct or wrong.
3. **Given** a judged picture field, **When** a player reviews it, **Then** the image, question, answer and available attribution remain associated with the same field.
4. **Given** a text-only field or an existing game, **When** players use it, **Then** its presentation, selection, scoring and three-round flow continue to work as before.

---

### User Story 2 - Explore diverse visual topics (Priority: P1)

Players encounter a broad, family-friendly selection of original picture questions, including famous people, road signs, notable buildings, paintings and another varied visual subject.

**Why this priority**: Picture support is useful only when the game includes enough engaging content to discover.

**Independent Test**: Count the new playable picture questions by topic, inspect representative examples and sources, and play a card from each of the five topic types.

**Acceptance Scenarios**:

1. **Given** the expanded catalog, **When** distinct new picture questions are counted, **Then** at least 100 are playable across at least five distinct visual concepts, with at least 20 per concept.
2. **Given** the five concepts, **When** the catalog is inspected, **Then** it includes identifying people, interpreting road signs, identifying buildings, identifying paintings, and a fifth visual subject such as animals or everyday objects.
3. **Given** a visual question, **When** players consider it, **Then** its question specifies whether the answer is the person, the building, the painting, the meaning of the sign, or another clearly defined fact; the image does not display the answer as a caption.
4. **Given** visual content and existing questions in the same game, **When** a wall is drawn, **Then** the same underlying question is not repeated through a paraphrase or reversed formulation.
5. **Given** a new game, **When** the six categories are drawn, **Then** the existing automatic random selection and five distinct concepts per selected category remain in effect; image questions appear within existing categories without a new setup step.

---

### User Story 3 - Accessible, reliable and reusable images (Priority: P2)

Players can use the game when an image fails to appear, and contributors can establish where every image came from and whether it may be reused.

**Why this priority**: Visual content must not prevent play or introduce unclear image rights.

**Independent Test**: Inspect picture metadata and credits, use the non-visual clues without seeing the images, and simulate an unavailable image during play.

**Acceptance Scenarios**:

1. **Given** an image cannot be displayed, **When** its field is presented, **Then** players are told that the image is unavailable, can use a meaningful bilingual text clue and can continue playing without a broken or misleading answer.
2. **Given** a player who cannot perceive the image, **When** they access a picture field, **Then** they receive a meaningful non-visual clue and accessible image description without the answer being automatically disclosed.
3. **Given** a picture, **When** its credits are opened, **Then** its creator, source, applicable licence or public-domain basis, any required attribution and relevant modifications are available; a credit link that may reveal an answer is clearly identified.
4. **Given** an image without a verified permission or reuse basis compatible with the intended use, **When** content is prepared, **Then** that image is not distributed or selected for play.

### Edge Cases

- Portraits may show several people, a person at an unfamiliar age, or names with multiple accepted spellings. Choose a clear subject, add enough context and record reasonable answer variants.
- Road signs and their precise legal meanings differ by country and may change. Identify the jurisdiction and, where needed, the relevant scope or date; do not present quiz content as a substitute for current road-safety guidance.
- A building can have several common names; an artwork can have translated titles, copies, crops or attributions in dispute. Use sufficiently distinctive images and accepted variants, and identify the specific work or version.
- Image credits, filenames, accessible names or embedded text can accidentally reveal the answer. Ordinary presentation must not disclose it before judgment; warn before opening an external credit that may contain it.
- If an image is unavailable or slow to appear, show an explicit status and preserve an answerable text alternative. Do not silently substitute an unrelated picture or award points.
- Keep images recognisable and controls usable at the existing minimum landscape window size, including longer bilingual clues, without obstructing other fields.
- Image content must be suitable for mixed family groups including ages 13–18 and must not require players to perform unsafe actions.
- Repetition remains possible between separate games because game history is not saved. Random selection must not promise a picture question in every game.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The game MUST support optional image clues on individual question fields while preserving existing text-only questions and their content.
- **FR-002**: Players MUST see each image clue and its concise English and Latvian text before the associated answer is revealed.
- **FR-003**: Selecting, judging and reviewing a picture field MUST preserve the existing correct/wrong decisions, score handling, turns and answer-source access.
- **FR-004**: The catalog MUST add at least 100 distinct playable image-based questions across at least five different concepts, with at least 20 per concept, including people, road signs, buildings and paintings.
- **FR-005**: Picture questions MUST use original question wording, be suitable for mixed-age family play, and include English and Latvian clues, solutions and relevant accepted variants.
- **FR-006**: Each road-sign question MUST identify its applicable jurisdiction and use a source that supports the meaning being asked.
- **FR-007**: Each picture question MUST include an accessible, non-answer-revealing description and meaningful bilingual text clues that allow play if the picture is unavailable.
- **FR-008**: The game MUST clearly indicate when a picture is unavailable and allow the affected field to remain playable through its text clue, without silently replacing the image or changing the answer.
- **FR-009**: The game MUST provide image credits and the licence information required for reuse, including creator, original source, licence or public-domain basis, and modifications where applicable. Accessing credits MUST NOT automatically expose the answer before it is judged.
- **FR-010**: Each distributed picture MUST have an individually established reuse basis appropriate to distribution and use; images with unknown or incompatible terms MUST NOT be included or selected.
- **FR-011**: The catalog MUST retain traceable image provenance separately from the factual source for the answer when they differ.
- **FR-012**: The existing random six-category draw, 30-card wall, ten fields per card, distinct concepts within each category and three-round rules MUST remain intact.
- **FR-013**: Existing eligible text questions MUST remain available, and picture questions MUST NOT create repeated fields or repeated underlying questions within a selected wall.
- **FR-014**: Images required for the shipped questions MUST be available during ordinary play, and the game MUST remain usable if an image fails.
- **FR-015**: Independently unreviewed factual drafts MAY be playable under the existing policy, but their status MUST NOT be presented as independently approved; reuse rights for each distributed image remain mandatory.
- **FR-016**: Image questions MUST be integrated into existing topical categories, not a separate picture category; retain existing questions and use compatible alternative cards where necessary.

### Key Entities

- **Question field**: A bilingual clue, answer, accepted variants and factual sources, optionally associated with an image clue.
- **Image clue**: The picture, non-visual description, visual subject and relationship to the question; it must not reveal the answer by default.
- **Image provenance**: The creator, source, rights or licence basis, required attribution and any changes for a specific image.
- **Visual concept**: A distinct kind of picture question such as identifying a person or interpreting a road sign, associated with one playable position per category.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 100 distinct playable picture questions are available, with at least 20 in each of five visual concepts covering the requested topics.
- **SC-002**: In a representative playthrough, all five visual concepts can be selected, judged and reviewed using the existing scoring rules.
- **SC-003**: At the existing minimum 1280 × 720 landscape size, every field on representative picture and text cards remains visible and operable without overlap or answer disclosure.
- **SC-004**: Every distributed picture has a recorded source and reuse basis, and all required credits are accessible to players.
- **SC-005**: In tests with missing images, every affected field displays an explicit status and remains answerable using its bilingual text clue.
- **SC-006**: Every sampled wall has six different categories, 30 cards, ten distinct fields per card and no known repeated question.

## Assumptions

- Picture content is added to the existing unified catalog rather than replacing it. The user previously permitted playable factual drafts without mandatory independent review; this does not waive image reuse requirements.
- The five concepts and 100-question minimum provide an initial, testable interpretation of “many”; more visual topics can be added later. Creative subjects should include material likely to interest teenagers as well as adults.
- English and Latvian remain the game languages. English-language research sources are welcome when they support the specific facts and image provenance.
- Road signs may come from more than one country, including Germany or Latvia where appropriate; every question names its country rather than assuming a universal meaning.
- Six categories remain randomly drawn without persisted history. A particular new image concept may therefore not appear in every game.
- Examples and topic inspiration do not grant rights to copy another quiz or image. Only individually verified assets may be distributed; reasonable attribution remains visible or accessible where required.

### Research leads

- [Kahoot image-question ideas](https://kahoot.com/blog/2020/07/02/features-increase-engagement-using-images-kahoot/) and [visual quiz topics](https://ahaslides.com/blog/pick-image-quiz/) suggest formats; write original questions rather than copying theirs.
- [The Met open access](https://www.metmuseum.org/en/hubs/open-access) and [Art Institute of Chicago open access](https://www.artic.edu/open-access-images) offer identified public-domain artwork images; verify the specific work and terms.
- [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en) explains that individual files can have attribution and other licence conditions.
- [UK Highway Code traffic signs](https://www.gov.uk/guidance/the-highway-code/traffic-signs) is a jurisdiction-specific meaning reference, not blanket permission to reuse every image.
