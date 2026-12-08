# Best game ever

A browser-based family quiz for 2–10 players. English and Latvian are shown together throughout the game. Play individually or in randomly assigned balanced teams, taking turns.

The game includes a six-by-five wall with 30 cards and 300 fields per game, three rounds, local resume, and a rematch. At the start of each game, alternative cards are drawn for available wall positions. Selecting a field reveals its answer immediately; players judge both open and true/false answers manually. A correct answer earns a provisional point and play moves to the next active party. Pass to bank your provisional points; an incorrect answer loses your provisional points and eliminates you from that card. Scores show the combined banked and provisional total. Revealed answers provide source links.

The original categories, prompts, questions and answers are in `src/content/catalog.ts`; additional questions are in `src/content/imported.ts`. The imported catalog adds 257 questions after removing duplicate questions.

**Content review is not complete.** The game is playable, but the facts, source relevance, accepted variants, and English/Latvian translations have not all been independently verified. Do not treat it as release-ready until the checks in [content review](docs/content-review.md) are complete.

## Run locally

Requires Node.js 24 and npm.

```powershell
npm ci
npm run dev
```

Open the address printed by Vite. Games are saved in the current browser's local storage; clearing browser data or switching browsers will not preserve a game.
Choose Continue to resume a saved game; older compatible saves are migrated only when you confirm. Use the fullscreen control during play to enter or exit fullscreen.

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
