# Content review status

The playable inventory is `src/content/bank.json`: 1,117 distinct field IDs across 16 categories and 114 candidate cards. Each game draws six categories, 30 cards and 300 fields. The original 300 fields in `src/content/catalog.ts` and 257 imported fields in `src/content/imported.ts` remain migration references; the running game no longer imports either inventory. Automated tests validate the wall, field count, required bilingual text, answer structure and source URL syntax.

## Release gates (recorded baseline)

| Gate | Current evidence and status |
|---|---|
| Playable question inventory | 1,117 fields. The documented 1,500-question goal remains unmet. |
| Picture questions | 29 pictured fields in four categories; the target of 100 picture questions across five visual concepts (at least 20 per concept) is unmet. The existing authoring goal separately describes 100 **new** image questions, of which 90 remain outstanding; do not conflate that with the 29-field current inventory. |
| Facts, answer variants, and source relevance | Independent claim-level review is incomplete. URL validity and article-title checks do not prove that a source supports its specific answer. |
| English/Latvian translation | Independent review remains incomplete, including the newer draft material. |
| Image reuse and rights | Catalog records contain per-image provenance, but that alone is not proof of permission or third-party rights. Confirm the specific source, license, attribution, modifications, and applicable rights for each asset before adding or distributing image content. |
| Difficulty stars | Not calibrated. Star labels must not be presented as evidence-based difficulty ratings. |

These are content/release gates, separate from the UX redesign. The responsive and gameplay changes may ship while these gaps remain visible; they do not authorize new trivia, translations, factual claims, rights metadata, or claims of approval.

On 2026-12-08, the 198 distinct Wikipedia article titles in an earlier catalog version were checked via the Wikimedia API, following redirects. All resolved to existing articles rather than disambiguation pages. Several music links were subsequently made more specific and still need to be rechecked. This title check does not prove that the linked page loads in every environment or supports the associated answer. A subsequent automated article-text check was interrupted by the Wikimedia API rate limit and is not a completed review.

On the same date, 174 Wikipedia titles used for imported fields were checked through the API. One disambiguation link was replaced with the specific Calvados article. Missing links in the supplied catalog were supplemented with topic references, including the NIST metric-prefix reference for calculation questions. These checks do not establish that each reference supports its particular answer.

The user explicitly removed mandatory independent approval on 2026-12-09. Draft fields may therefore be played, while explicitly rejected or needs-review fields remain excluded. Source links, factual claims, answer variants and EN/LV translations have not all been independently checked; do not describe draft fields as approved or independently verified.

## Picture clue status

There are 29 picture fields in four existing categories: Wild surprises 17, Music 5, Film & TV 6 and Bonn 1. Nineteen are existing questions enhanced with images; ten are new animal questions on an alternative card at the existing animal-identification position. Both animal cards remain eligible for random selection. There is no separate picture category. The planned minimum of 100 new image questions across five visual topics remains unmet: 90 new questions, and the other topic sets, are still outstanding.

The bundled image `public/quiz-images/b0002.jpg` depicts the Godesburg. Its [Wikimedia Commons file page](https://commons.wikimedia.org/wiki/File:Godesburg_2_db.jpg) identifies the creator as Dickbauch and offers the image under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); the bundled file is Wikimedia's 500-pixel-wide resized version. The creator, source, licence and modification are available through the picture credits during play. The file page was checked on 2026-12-09; its image metadata and SHA-256 are recorded separately from the answer source in the catalog.

The other 28 photographs and illustrations were inspected visually and against their individual Wikimedia Commons file pages and licence metadata. Each catalog record links to the specific file and licence and records the creator, credit, changes and SHA-256. Most are Commons-resized versions; prior crops and the trombone's format conversion are disclosed. The photographs of actors are used as editorial identification clues, not endorsements; portrait and other non-copyright rights may differ by jurisdiction. A photograph with a visible answer and candidates with unclear or conflicting terms were excluded. The ten new animal clues use separate topic sources; their factual and Latvian wording remain draft rather than independently approved.

Before adding another image, check its specific source and terms, subject and third-party rights, required attribution and modifications; record a file hash and substantive, non-spoiling EN/LV descriptions. A valid metadata record or a source website's general statement does not by itself establish permission. A separate Bonn Minster image was not used because its source page contained inconsistent licence statements. This rights check does not imply independent factual or translation review.

## Feature 005 migration and current status

Migration tests account for all 300 original and 257 imported field IDs, with 557 unchanged ID mappings; the 23 filler appearances remain references rather than additional fields. The original 58 candidate cards retain their active prompts, and the original imported prompt replaced before migration is retained separately on `import-c5-1`. No legacy field disposition is unresolved.

Added 250 draft fields: Space 50, Digital life 50, Nature 50 and Puzzles & maths 100. A further 150 draft fields cover Latvia, Bonn and Games & play, with 50 fields in each category. Latvia includes language, places, traditions, food and symbols; Bonn covers landmarks, museums, Beethoven, history and districts; Games & play includes video games, Minecraft and tabletop play.

Another 150 draft fields cover Wild surprises, Wordplay and Creative world, 50 in each category. These include animal facts, English idioms and puzzles, art and animation, and surprising invention stories. The new questions use original wording and source links, with English-language research leads including the Smithsonian, San Diego Zoo, Britannica, Cambridge Dictionary and Merriam-Webster. The maths category includes generated arithmetic and measurement exercises. Some sources were consulted during authoring, but not every individual question, link or translation has been checked. The staged strict-review adapter remains available for contributor tests, whereas the runtime deliberately allows drafts under the changed policy. The category target is met, while the 1,500-question target remains unmet.

## Feature 005 research matrix

These are **topic leads**, not sourced or approved questions. Five proposed concepts per row are candidates, not a proof of distinctness or a difficulty ranking. Teen-oriented examples are integrated throughout; suitability and relevance must be checked for each field. Write original questions and independently verify the reuse basis, attribution, specific claim, variants and both languages before approval. An overview page does not establish a fact about a particular item or grant permission to copy a question.

| Category | Five potential concepts | Research leads and teen-oriented directions |
|---|---|---|
| Music | Instrument sound production; group origin; composer/work; musical intervals; musical roles | [Latvian Cultural Canon](https://lnb.gov.lv/lv/kulturas-kanons/), [Smithsonian education](https://my.si.edu/collections/smithsonian-for-educators) and [Philharmonia instrument guides](https://philharmonia.co.uk/resources/instruments/); contemporary instruments and collaborative music-making. |
| Film and TV | Animation technique; character's work; filmmaker; film release period; cinematic role | Latvian Cultural Canon and Smithsonian education; animation and clearly specified age-appropriate works. Check official film credits for each claim. |
| Sport and movement | Equipment; team size; venue and event; measured distance; rules | [IFAB Laws of the Game](https://www.theifab.com/laws/latest/the-players/) is a rule-source lead; accessible team and movement activities. Confirm sport and rule edition for each answer. |
| World and geography | Landmark location; river and city; map coordinates; landform; country code | [NASA education](https://science.nasa.gov/learn/lessons-and-activities/) links Earth-observation and geography activities; satellite views and maps. Find specific national or international geographic authorities. |
| Everyday science | Physical units; element symbols; scientific statements; binary numbers; SI prefixes | [NIST SI program](https://www.nist.gov/pml/owm/metric-si) and NASA education; measurements, devices and everyday materials. |
| Food and drink | Plant ingredients; regional dishes; edible plant parts; preparation techniques; mass proportions | [FAO food composition](https://www.fao.org/food-composition/en/) and Smithsonian education; varied cuisines and food-science calculations. Avoid assuming a single universal recipe. |
| Latvia and the Baltics | Cultural traditions; landscapes; art forms; regional landmarks; languages | Latvian Cultural Canon and [Latvian nature museum](https://www.lndm.gov.lv/lv/pakalpojumi/skolam); youth-accessible local culture and nature. Seek primary institutions in all three Baltic countries. |
| Nature and wildlife | Adaptations; habitats; plant functions; ecosystems; conservation methods | Latvian nature museum and Smithsonian education; Baltic wildlife and ecosystem observations. |
| Space and astronomy | Solar-system objects; observational instruments; spacecraft purposes; orbital motion; Earth observation | NASA education; space exploration and satellites. Scope missions and dates. |
| Games and play | Platform and game; game mechanics; tabletop components; game designers; game history | [The Strong electronic-game collections](https://www.museumofplay.org/collections/icheg/); board games and appropriately scoped video games. Find object-level records. |
| Digital life and media | Suspicious messages; source versus claim; file formats; privacy choices; media production | [UK online media literacy resources](https://www.gov.uk/guidance/online-media-literacy-resources); practical, safe situations relevant to young people. |
| Art and design | Media; artistic techniques; design purpose; work and creator; architecture | Latvian Cultural Canon and Smithsonian education; illustration, objects and public spaces. Check object rights and attribution. |
| Books and stories | Character and specified work; author and work; narrative form; literary technique; book format | Latvian Cultural Canon and Smithsonian education; inclusive, age-appropriate stories. Use original clues, not copied passages. |
| History and inventions | Historical objects; dated events; inventions and contributors; communication technologies; chronology | Smithsonian education and Latvian Cultural Canon; everyday technology and multiple cultural perspectives. Confirm dates and contributors with primary records. |
| Puzzles and mathematics | Number patterns; proportions; geometric properties; logic; arithmetic with units | [NRICH secondary students](https://nrich.maths.org/students/secondary) and NIST SI; original puzzles with uniquely demonstrable solutions. |

Research access checked on 2026-12-09: the linked National Library, Latvian nature museum, Smithsonian education, NASA, NIST, FAO, Strong Museum, GOV.UK, NRICH and Philharmonia overview pages were retrieved; the IFAB page loaded but the available extract did not expose the rule text. The American Museum of Natural History and Library of Congress pages returned HTTP 403, the Metropolitan Museum returned HTTP 429, and an Olympic Museum page timed out. These inaccessible pages and any specific linked records still need direct access and claim-level verification. No source or topic lead above has been approved for a particular field.

## Question concepts

The playable wall now assigns each concept to one position per category. All original cards are retained: those with the same concept are alternatives at the same position, including the reversed capital questions and the element symbol true/false card. Consequently some original cards have moved away from their previous difficulty position; the stars do not constitute a verified difficulty rating.

| Category | 1 star | 2 stars | 3 stars | 4 stars | 5 stars |
|---|---|---|---|---|---|
| Music | Song performer | Instrument | Group origin | Composer | Musical interval |
| Film & TV | Character's film | Character's animal | Actor | Release decade | Director |
| Sport | Identify sport | Team size | Olympic host city | Distance | Decathlon event |
| Around the world | Capital and country | Landmark country | City's river | Country code | Compare capital latitudes |
| Everyday science | General true/false | Physical unit | Element symbol | Binary conversion | SI prefix |
| Food & drink | Ingredient | Regional speciality's origin | Plant part | Cooking technique | Sugar mass |

The five original cards of each category share the first position, except science where they share the third. The imported cards remain at their original positions; `import-c0-1`, `import-c1-1`, and `import-c5-1` are completed using fields from their corresponding first-position original card. These additions match their prompts and can never be selected alongside that original card. The two positions without an imported card are world 1 and science 3.

The six legacy positions, five mathematics positions and one animal position with alternatives are randomly selected; the other positions currently have one card each. New games can therefore reuse questions, particularly from those fixed positions. No previous game is stored, so repeats between separate games are not prevented.

The concept matrix and structural checks do not verify factual accuracy, source relevance, translation quality, or the real-world difficulty of the questions. Field-by-field review remains open.

## Question-variety audit

The original maths sets repeated one operation template across all ten fields: multiplication facts, 10% calculations, quarter-of calculations, arithmetic sequences with a fixed step, and minutes-to-seconds conversions. These are now varied within each ten-field set. The five-star time questions include mixed units, elapsed-time comparisons, and multi-step arithmetic; fractions, percentages, and sequences also use different operations and patterns. The new Latvian prompts and answers still need independent language review.

This is not a full five-star difficulty calibration. Several other five-star sets remain mostly direct recall or lookup (for example SI prefixes, musical intervals, animal sounds, and Bonn districts); the star label alone is not evidence that a question needs multi-step reasoning. Those sets need a separate editorial pass with claim-level source and translation checks before being described as harder or approved.
