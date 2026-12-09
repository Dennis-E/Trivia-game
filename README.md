# Best game ever

A browser-based family quiz for 2–10 players. English and Latvian are shown together throughout the game. Play individually or in randomly assigned balanced teams, taking turns.

Use a landscape browser window with at least 1280 × 720 available CSS pixels. The icon in the arena's top right enters or exits fullscreen. Smaller or portrait windows show a size notice until the window is enlarged.

Enter player names in the growing list and select individual play or an available team count. Individual play starts directly; teams name themselves in the lineup. Player and team names must be nonempty, no longer than 16 UTF-16 code units, and fit within 78 pixels when measured in the setup's bold 14-pixel font. Wide characters therefore reduce the number that fits; invalid input is shown rather than truncated.

The game includes a six-by-five wall with 30 cards and 300 fields per game, three rounds, and a rematch. Each game randomly selects six categories and draws alternative cards where available. Selecting a field opens its answer in a dialog; players judge both open and true/false answers manually. A correct answer earns a provisional point and play moves to the next active party. Pass to bank your provisional points; an incorrect answer loses your provisional points and eliminates you from that card. Scores show the combined banked and provisional total. Select a judged field to review its answer, variants and source links again. After three rounds, the result dialog celebrates all parties placed in the top three, including ties.

The playable categories, cards, questions and answers are in `src/content/bank.json`. It contains 1,117 distinct fields in 16 categories, including Latvia, Bonn, Games & play, Wild surprises, Wordplay and Creative world. Twelve category positions have alternative cards; other positions currently have one card each. Questions can repeat between games because no previous selection is stored. The original `catalog.ts` and `imported.ts` are retained as migration references, not runtime sources. The earlier goal of 15 categories is met, but 1,500 questions is not yet met.

Picture clues are mixed into Music, Film & TV, Bonn and Wild surprises, not placed in a separate picture category. There are 29 pictured fields: 19 existing questions and 10 new animal questions on an alternative card. Select **View / Credits** to enlarge a picture or view its attribution before revealing the answer. If an image is unavailable, its English and Latvian text clue remains usable. Categories and alternative cards are drawn randomly, so pictures will not appear in every game. The target of 100 new picture questions is not yet met.

**Content review is not complete.** The user chose to play without an independent approval requirement. Facts, source relevance, accepted variants and English/Latvian translations have not all been independently verified; see [content review](docs/content-review.md).
Some original cards have been reassigned to the same position to prevent repeated concepts. The star levels have not been independently reviewed for difficulty.

## Run locally

Requires Node.js 24 and npm.

```powershell
npm ci
npm run dev
```

Open the address printed by Vite. Each load starts a fresh game; reloading discards the current game. Existing browser saves are ignored and left untouched. Each new game announces its starting party.

On Windows, after running `npm ci` once, double-click `start-quiz.cmd` to start the server and open the game. Keep its window open while playing. Do not open `index.html` directly in the browser: the application must be served by Vite or another web server.

## Test and build

```powershell
npm test
npm run typecheck
npm run build
```

The tests cover the game rules, persistence, setup and catalog structure. Structural validation does not establish factual accuracy or translation quality. The production files are written to `dist`.

## GitLab Pages

After completing the content review, put the project in a GitLab repository and enable Pages. Run the manually triggered Pages job on the default branch. The job builds and publishes `dist`; relative asset paths support project subpaths. Actual deployment has not been performed.
