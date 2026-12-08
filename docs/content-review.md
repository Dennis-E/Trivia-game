# Content review status

The original cards and their 300 fields are maintained in `src/content/catalog.ts`. The 257 additional fields imported from the supplied question catalog are in `src/content/imported.ts`; a new game draws from alternative cards while retaining 30 wall positions and ten fields per card. Automated tests validate the wall, field count, required bilingual text, answer structure and source URL syntax.

On 2026-12-08, the 198 distinct Wikipedia article titles in an earlier catalog version were checked via the Wikimedia API, following redirects. All resolved to existing articles rather than disambiguation pages. Several music links were subsequently made more specific and still need to be rechecked. This title check does not prove that the linked page loads in every environment or supports the associated answer. A subsequent automated article-text check was interrupted by the Wikimedia API rate limit and is not a completed review.

On the same date, 174 Wikipedia titles used for imported fields were checked through the API. One disambiguation link was replaced with the specific Calvados article. Missing links in the supplied catalog were supplemented with topic references, including the NIST metric-prefix reference for calculation questions. These checks do not establish that each reference supports its particular answer.

Before release, review every field and each listed answer variant against its source, check link reachability, and independently check English/Latvian meaning and readability. Record results by stable field ID. Do not mark the content or translations as approved until those checks are complete.
