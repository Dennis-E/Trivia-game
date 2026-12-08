# Validation quickstart

After implementation, install dependencies with `npm install`, start with `npm run dev`, run automated checks with `npm test`, and build with `npm run build`.

1. Create three balanced teams and play three rounds: verify nine different cards and three selections and first turns per team.
2. Execute the [acceptance cases A–I](spec.md#verbindliche-akzeptanzfälle), including both answer modes, tenth-field banking, tied winners, and mouse, keyboard and reload checks for a used wall cell.
3. Reload after revealing an open answer and again after judging it; confirm the same phase then no duplicate points.
4. Validate 30 positions and 300 complete fields with the content validator. Review the documented sources, link reachability and English/Latvian meaning checks for every field before release.
5. In a browser, inspect a ten-field English-Latvian card at laptop/TV size and narrow smartphone size, including keyboard navigation.
6. Serve the production build under a non-root project path and verify assets and play. See [UI contract](contracts/ui.md) and [data model](data-model.md).

The game and production build are implemented. The per-field source and language review remains open; see [content review](../../docs/content-review.md).
