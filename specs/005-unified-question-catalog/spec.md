# Feature Specification: Unified, Diverse Question Catalog

**Feature Branch**: Not specified

**Created**: 2026-12-09

**Status**: Draft

**Input**: Create a unified source of categories and questions; research many creative categories and substantially more questions, including topics suitable for ages 13–18.

## Clarifications

### Amendment 2026-12-09 — playable draft content

The user requested new categories and random category selection and explicitly removed the independent-review prerequisite ("keine prüfpflicht"). Draft questions may be used in the running game without presenting them as independently reviewed. This supersedes the earlier approval-as-a-playability-gate wording below; explicitly rejected and needs-review content remains excluded. The target of 1,500 questions across 15 categories remains open.

### Session 2026-12-09

- Q: How large should the reviewed catalog be? → A: At least 1,500 questions in 15 categories, including suitable existing questions.
- Q: How are the six categories for a game chosen? → A: Randomly and automatically.
- Q: How should topics for 13–18-year-olds be offered? → A: Integrate them into the general categories rather than a separate youth area.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A single trustworthy catalog (Priority: P1)

A content contributor finds categories, card questions and answer fields in one authoritative catalog. They can identify what is already present, preserve useful existing material and add or correct questions without maintaining conflicting copies.

**Why this priority**: A larger bank is manageable only when the game and contributors use the same source of truth.

**Independent Test**: Trace existing categories and an original and an imported field from the unified catalog to playable cards; correct a test question in the authoritative source and verify the resulting card uses that correction.

**Acceptance Scenarios**:

1. **Given** the existing original and imported material, **When** it is consolidated, **Then** each retained unique field has one authoritative record and its existing identity, meaning, bilingual text, accepted answers and relevant sources are preserved unless a documented correction is necessary.
2. **Given** the catalog, **When** a contributor locates a category, card question or field, **Then** the relationships and review status are clear without reconciling multiple authoritative inventories.
3. **Given** duplicated, incomplete, conflicting or unverified material, **When** it is reviewed, **Then** it is flagged or consolidated with a traceable decision; it is not silently discarded or counted more than once.
4. **Given** a question not approved for play, **When** a game is generated, **Then** that question is not selected and the reason remains available to contributors.

### User Story 2 - Discover more categories and questions (Priority: P1)

Players enjoy a much broader pool of original, well-sourced questions spanning familiar and surprising subjects. The catalog also includes contemporary and creative subjects that can interest teenagers without excluding adults.

**Why this priority**: More categories and a substantially larger bank make repeated play more engaging.

**Independent Test**: Count reviewed, distinct playable questions by category and concept; independently sample their sources, translations and suitability for ages 13–18.

**Acceptance Scenarios**:

1. **Given** the completed catalog, **When** reviewed playable material is counted, **Then** at least 1,500 distinct fields are available across at least 15 distinct categories; existing suitable material counts once.
2. **Given** any playable category, **When** its content is examined, **Then** it contains five distinct card-question concepts, each with at least 20 distinct, suitable fields that answer that concept.
3. **Given** each playable category, **When** its questions are reviewed, **Then** at least 20 fields are identified as relevant and suitable for ages 13–18, integrated with other engaging family questions rather than isolated into a separate youth mode or treated as representative of every teenager's interests.
4. **Given** a question proposed from research, **When** it is approved, **Then** its factual answer, accepted alternatives, source relevance, age suitability and English/Latvian meanings have been checked and the result recorded.
5. **Given** research material, **When** questions are authored, **Then** they use original wording or material permitted for reuse, with attribution where required; links alone do not prove accuracy or reuse permission.

### User Story 3 - Varied games without repeated concepts (Priority: P1)

At the start of each new game, six different categories are automatically drawn from the eligible catalog. Within each category, the five levels ask meaningfully different questions, and alternate fields provide opportunities for different games.

**Why this priority**: A large catalog must actually reach the game while preserving the familiar play flow and avoiding the repetitive cards previously identified.

**Independent Test**: Generate many games with controlled selections and verify six different eligible categories, 30 playable cards, distinct concepts in each category, and access to at least two non-overlapping field sets at every position.

**Acceptance Scenarios**:

1. **Given** at least 15 eligible categories, **When** a new game starts, **Then** six distinct categories are chosen automatically, without an extra category-choice screen, and each eligible category has a chance to be selected.
2. **Given** a selected category, **When** its five levels are played, **Then** each card has a genuinely different concept, not a paraphrase or reversal of another level's question.
3. **Given** a selected card, **When** it is played, **Then** its ten distinct fields answer its common question; answers, variants and sources remain available in the existing answer dialog.
4. **Given** a category and level, **When** different eligible alternatives are selected, **Then** at least two sets of ten fields with no shared field or repeated underlying question are possible.
5. **Given** two separate games, **When** random selections are made, **Then** different categories and fields are possible, but repeats are not falsely promised to be impossible across games without saved history.

### User Story 4 - Review and maintain the bank (Priority: P2)

A contributor can trace each question to its sources and review decisions, find stale or ambiguous answers and prevent incomplete material from appearing in games.

**Why this priority**: A high-volume catalog remains useful only if quality, translations and age suitability can be maintained.

**Independent Test**: Introduce a duplicate, a missing translation, a questionable source and a time-sensitive answer into a test catalog; confirm each is identified and cannot be treated as approved without review.

**Acceptance Scenarios**:

1. **Given** an unclear answer with multiple valid interpretations, **When** it is reviewed, **Then** the question is clarified, all relevant accepted answers are recorded, or it remains unavailable for play.
2. **Given** a time-sensitive question, **When** it is approved, **Then** the relevant date or scope and a recheck date or condition are recorded; outdated or unverifiable facts do not silently remain approved.
3. **Given** insufficient approved material for a position or fewer than six eligible categories, **When** a game is requested, **Then** the problem is clearly reported rather than silently fabricating content, duplicating a field or changing the rules.

### Edge Cases

- Duplicate facts phrased differently, inverse questions, translations, renamed items, identical hints under the same concept and copied filler do not count as separate questions. Similar names with different meanings must not be merged without review.
- Existing IDs and answer variants are retained where their meaning is unchanged; intentional corrections, merges or removal from play are documented with traceable original IDs.
- A source URL that resolves may still be unrelated, outdated, inaccessible or insufficient to support a specific answer; ambiguous sources or translations remain unapproved.
- Popular-culture references can date quickly, differ by region or have multiple editions and valid answers. Specify edition, country or date where needed; do not assume teenagers know every trend or franchise.
- Questions for teenagers must be inclusive and appropriate for mixed 13–18 and adult groups, without stereotyping, bullying, explicit content or encouraging unsafe activities. No age or other personal data needs to be collected.
- A randomly drawn game has no repeated category or question field and its five concepts per category remain distinct. Separate games can repeat because no cross-game history is stored.
- Existing six-category, five-level board, ten fields per card, three rounds, scoring, colors, bilingual UI, accessibility and arena behavior remain intact.
- If an eligible category loses approved content, it must not be selected until it meets the minimum again; report when fewer than six remain.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The product MUST have one authoritative, contributor-accessible catalog for categories, card-question concepts, fields, answers, accepted variants, sources and review status. The game MUST derive its playable content from that catalog rather than independently maintained copies.
- **FR-002**: The consolidation MUST inventory both existing sources, retain all useful distinct material, identify duplicates and conflicts, and record mapping and disposition for existing identities. Unverified or unsuitable material MUST remain traceable but MUST NOT be presented as approved.
- **FR-003**: The approved playable catalog MUST contain at least 1,500 distinct question fields distributed across at least 15 meaningfully distinct categories, including suitable retained existing fields.
- **FR-004**: Every playable category MUST contain five meaningfully different concepts, and each concept MUST have at least 20 distinct approved fields, sufficient for two non-overlapping ten-field cards.
- **FR-005**: Each playable category MUST integrate at least 20 reviewed questions relevant and suitable for ages 13–18, alongside questions appealing to mixed-age family groups. It MUST NOT require an age profile or separate youth mode.
- **FR-006**: Content research MUST explore a broad range of cultures, subjects and question types, including existing categories, Latvian/Baltic perspectives, youth interests and globally diverse examples. The research leads in this specification are a starting point, not pre-approved content.
- **FR-007**: Before a field is approved, a reviewer MUST check its question, answer, accepted variants and optional fact against relevant sources; check English and Latvian meaning, readability, age suitability, duplication and reuse rights; and record the outcome by stable field identity.
- **FR-008**: Each approved field MUST have a complete English and Latvian hint and answer, applicable accepted variants, at least one source supporting its specific factual claim, and a review record. Optional facts and true/false values MUST be accurate and consistent with the answer.
- **FR-009**: Identical questions, paraphrases, reversed expressions of the same fact, translated duplicates and duplicated filler MUST NOT be counted as distinct fields. A genuinely different question about the same subject may be kept if it tests a different fact.
- **FR-010**: Each new game MUST automatically select six distinct eligible categories from the catalog; every eligible category MUST have a nonzero chance of selection. The game MUST retain five levels per category, one question per card and ten fields per card.
- **FR-011**: All candidate cards at different levels of the same category MUST have different question concepts. All fields MUST fit their card's question, and distinct selectable cards at each position MUST include at least two non-overlapping sets of ten approved fields.
- **FR-012**: Selection MUST NOT repeat a category, field or underlying question within a game. It MUST allow different eligible fields and categories in later games but MUST NOT promise repeat-free games across reloads or sessions without a history.
- **FR-013**: Unapproved, missing, ambiguous, stale or unsuitable material MUST be excluded from play with a clear reason. An insufficient eligible catalog MUST produce a clear error rather than repeating or inventing content.
- **FR-014**: Time-sensitive answers MUST identify their relevant date or scope and a review date or recheck condition. Accepted variants and any factual correction MUST be traceable.
- **FR-015**: Gameplay MUST remain available without a network connection; source links are opened only when a player chooses them. Research and review may use external sources.
- **FR-016**: Existing fresh-game behavior MUST remain: game progress and question history are not saved, old stored games remain untouched, and reloading begins a new game.
- **FR-017**: Existing bilingual gameplay, 30-position wall, star levels, ten-field card layout, scoring, three rounds, accessibility, fullscreen and minimum supported arena dimensions MUST remain unless this specification explicitly changes them.

### Key Entities

- **Catalog**: The single authoritative collection of categories, concepts, fields and their review information.
- **Category**: A distinct topic with a bilingual name and five playable question concepts.
- **Question concept**: A card's common bilingual question and the meaning shared by all fields that answer it; distinct from difficulty and individual examples.
- **Question field**: Stable identity, bilingual hint and answer, accepted variants, relevant sources, optional fact and true/false value, eligibility and review history.
- **Review record**: Outcome and rationale for factual, language, age, duplication and reuse checks, plus source and time-sensitivity information.
- **Game selection**: Six distinct categories and one eligible ten-field card at each of their five levels, selected for the current volatile game only.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 1,500 distinct, approved fields across at least 15 eligible categories are available; each category has at least five distinct concepts and 20 approved fields per concept.
- **SC-002**: Each existing source field has a documented disposition and traceable identity mapping; duplicate filler is not counted twice.
- **SC-003**: For every playable field, review evidence covers the factual answer, applicable variants, source relevance, English/Latvian equivalence, age suitability and reuse rights; unreviewed fields are not playable.
- **SC-004**: In 100 generated games and an exhaustive candidate-position check, each game has six distinct eligible categories, 30 cards, ten different fields per card and five distinct concepts per category; every position offers at least two non-overlapping sets.
- **SC-005**: A reviewer can locate and correct an identified field and its review status from the unified catalog without reconciling a second authoritative source; the game reflects the approved correction.
- **SC-006**: Each playable category has at least 20 reviewed fields identified as relevant and suitable for ages 13–18; these are integrated into family play without a separate youth mode.
- **SC-007**: A new game starts without network access or saved game history, and the existing gameplay and accessibility acceptance scenarios remain satisfied.

## Assumptions

- The 1,500-field goal is a release acceptance threshold, not a claim that the questions already exist or have been checked. The existing inventory has 557 distinct field IDs, not 557 independently approved facts.
- A field is one answerable item within a ten-field card; a card's shared prompt is a question concept. The minimum means at least 100 distinct approved fields per playable category.
- Category draw is random, not user-selected; six categories remain visible per game. Randomness gives variety but cannot guarantee no repeats across independent games when history is not saved.
- Teen-relevant examples are integrated throughout the catalog; there is no separate age gate, age collection or claim that all teenagers share the same interests.
- Difficulty labels remain, but assigning and validating difficulty is part of review rather than assuming a subject's position proves its difficulty.
- Research does not authorize copying protected content. Actual questions require original wording or verified permission and field-specific factual review.

## Research leads and candidate question ideas

This is exploratory research for specification, not an approved question catalog. Each idea below is an original question direction; it needs a specific authoritative source, an unambiguous answer, English/Latvian wording, age and duplication checks before use. Lists do not establish that an entire category or the 1,500-field target has been researched or approved.

| Candidate category | Example question directions |
|---|---|
| Music | Identify an instrument from how it produces sound; match a genre to a characteristic rhythm; identify a composer's work. |
| Film and TV | Identify an animation technique; match a character to an age-appropriate film; identify a director from a specified film. |
| Sport and movement | Identify a sport from its equipment; determine players on a standard team; match an Olympic host city to a specified year. |
| World and geography | Locate a landmark's country; match a river to a city; identify a geographic feature from a clue. |
| Everyday science | Match a unit to a quantity; decide whether a scoped science statement is true; identify an element from its symbol. |
| Food and drink | Identify a plant ingredient; identify a cooking technique; match a named regional dish to its place of origin. |
| Latvia and the Baltics | Identify a Latvian cultural tradition; match a Baltic landscape to its country; identify the art form of a cultural-canon work. |
| Nature and wildlife | Identify an animal adaptation; match a species to its habitat; identify a plant part used by the plant. |
| Space and astronomy | Identify a solar-system body; match an instrument to the kind of observation it makes; identify the purpose of a satellite. |
| Games and play | Match a historically significant game to its platform or creator; identify a game mechanic; recognize a classic board-game component. |
| Digital life and media | Identify a safe response to a suspicious message; distinguish an information source from a claim; explain the purpose of a digital format. |
| Art and design | Identify an artistic medium; match a design object to its purpose; distinguish a named art technique. |
| Books and stories | Match an age-appropriate character to a specified work; identify a narrative form; identify an author of a clearly specified work. |
| History and inventions | Order dated inventions; identify the purpose of a historical object; match an invention to a verified contributor. |
| Puzzles and mathematics | Continue a uniquely specified number pattern; calculate a simple proportion; identify a geometric shape from its properties. |

### Sources consulted for topic exploration

- [Latvian National Library: Latvian Cultural Canon](https://lnb.gov.lv/lv/kulturas-kanons/) — traditions, literature, music, art, design, performance, cinema and landscapes; the library describes material for students and a multilingual site.
- [Latvian National Museum of Natural History: schools](https://www.lndm.gov.lv/lv/pakalpojumi/skolam) — nature, STEM and environmental education for several school-age groups, including secondary students.
- [NASA Science: lessons and activities](https://science.nasa.gov/learn/lessons-and-activities/) — astronomy, Earth observation and science activities for middle and high school learners.
- [ESA Education](https://education.esa.int/) — European space and STEM teaching resources, including secondary-level learners; the separately linked ESA Kids area is aimed at younger children.
- [The Strong Museum: history of electronic games](https://www.museumofplay.org/collections/icheg/) — game history, creators, platforms and cultural context.
- [European School Education Platform: Terra Mission](https://school-education.ec.europa.eu/en/teach/teaching-materials/terra-mission-bringing-environmental-education-young-pupils) — climate, water, energy, waste and related themes; its stated age range is 8–14, so it is only a starting point for the younger end.
- [NRICH: secondary students](https://nrich.maths.org/students/secondary) — mathematics topics and reasoning activities for secondary learners.
- [National Geographic Kids: countries](https://kids.nationalgeographic.com/geography/countries) — geographic starting points; specific questions need age and source review.

Other leads discovered through search, but not independently retrieved in this session, include UNESCO's media-literacy curriculum, the British Film Institute's education resources, the Olympic Museum's teaching resources and the Metropolitan Museum's musical-instrument collection. They require direct source and access checks before use. No individual field or answer has been approved merely because a topic appears above.
