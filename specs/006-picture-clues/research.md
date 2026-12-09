# Research: Picture Clues

## Five visual concepts in the existing board

**Decision**: Distribute picture clues within the existing subject categories. Author at least 20 distinct fields in each of five visual topics: people, signs, buildings, paintings and animals. Preserve existing cards and add compatible alternative candidates where needed.

**Rationale**: The user explicitly requested pictures mixed into topical categories, not a picture category. The catalog draws one complete ten-field card per position, so alternatives can add compatible questions while retaining the existing ones.

**Alternatives considered**: A separate picture category or image-only mode would contradict the requested integration. Additional ideas such as food, close-ups, maps and everyday objects remain possible, subject to rights and meaningful alternatives.

## Image sourcing and attribution

**Decision**: Select actual image files individually and record their origin, creator, licence/public-domain evidence, required credit and modifications independently of factual sources. Prefer assets whose terms allow clear credits without spoiling a clue. Provide required credits at the point and in the manner required by each asset's terms; make full provenance accessible before reveal with a spoiler warning when needed and after reveal without a warning.

**Rationale**: [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en) states that terms vary by file and can require creator credit, licence links and disclosure or licensing of modifications; Commons does not guarantee its metadata. [Art Institute of Chicago open access](https://www.artic.edu/open-access-images) offers selected CC0 images, requests an artist/title/date/museum caption and cautions that users must assess third-party rights. Museum status, a search result or a filename is not itself proof for a particular asset. The Met open-access page returned HTTP 429 during this planning pass, so do not treat it as a verified source for a particular image.

**Alternatives considered**: Hotlink results from image searches or copy quiz pictures without individual verification; rejected for reliability and rights uncertainty. Use only a generic credits page after gameplay; rejected where a licence requires credits closer to the use.

## Local assets and deployment

**Decision**: Bundle verified raster files under `public/quiz-images/` with opaque filenames; catalog metadata refers to those asset names. Resolve them against Vite's configured base and test dev and a built project-subpath deployment. Use browser-native images and proportion-preserving sizing.

**Rationale**: The app already builds with Vite and `base: './'`; [Vite static asset documentation](https://vite.dev/guide/assets) states that public assets are served and copied without imports. Bundling avoids runtime dependence on external servers. Opaque names avoid accidental disclosure in browser UI; metadata is still accessible to those intentionally inspecting it.

**Alternatives considered**: External image URLs risk failure and reliance on third parties; dynamic `new URL(imagePath, import.meta.url)` is not statically transformed by Vite. Imported assets with a generated map could work but add an unnecessary manifest; verify the simpler base-aware public approach under the actual production path.

## Accessibility, preview and failures

**Decision**: Preserve the bilingual hint and add a non-answer-revealing EN/LV image description and answerable text clue for every picture. Give each field separate preview and selection controls; preview is keyboard accessible and does not reveal the answer. Indicate image load failure visibly and to assistive technology while retaining a usable text clue.

**Rationale**: The current field click immediately reveals the answer, while ten thumbnails in the ring can be too small to inspect. A separate preview gives players time to examine the clue without altering game state. [W3C image guidance](https://www.w3.org/WAI/tutorials/images/decision-tree/) recommends meaningful context-dependent alternatives; avoid duplicate announcements if equivalent text is already exposed alongside the image. A generic “image unavailable” by itself is not an answerable alternative.

**Alternatives considered**: Enlarge only after selecting the answer, which reveals too early; make every picture an inaccessible background; use nested buttons; or silently show a broken image, all of which fail the intended interaction.

## Signs, factual drafts and duplicate checks

**Decision**: State each sign's jurisdiction and cite an appropriate authority for its meaning; separately verify the sign image's rights. Research original bilingual text, answer variants and source evidence, and compare curated question identities against the whole catalog. Keep existing factual draft policy.

**Rationale**: The [UK Highway Code](https://www.gov.uk/guidance/the-highway-code/traffic-signs) explains its own jurisdiction's signs and notes variations, but factual reference alone does not grant blanket image reuse. The user expressly removed mandatory independent fact approval; image distribution rights remain a separate mandatory check. Structural duplicate tests cannot establish semantic uniqueness.

**Alternatives considered**: Treat road signs as universal, assume that official publication proves reusable image rights, or mark content approved solely because a URL exists; rejected.
