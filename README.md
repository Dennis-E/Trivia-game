# Trivia Party | Quizrunde

A welcoming browser trivia party game for 2–10 players. Choose English, Latvian, or both languages; both is the default. Play individually or in balanced teams and take turns together.

Use a phone, tablet, or shared display. The layout adapts to portrait and landscape screens, including 320px-wide phones; vertical scrolling is available when needed. The fullscreen icon enters or exits fullscreen but is optional.

Enter 2–10 player names. Names may be up to 16 UTF-16 code units and wrap to fit; they are not rejected for rendered pixel width. Choose individual play or one of the listed valid team counts. Teams have at least two players and name themselves before play starts.

Each game uses a six-by-five wall, 30 cards and 300 fields over three rounds. Players select a clue, agree on and say their answer, then explicitly reveal it. The group judges open and true/false answers manually. Correct earns a point at risk; Pass banks the current party's at-risk points and ends its turn on that card; Wrong loses that party's at-risk points and ends its turn on the card. Banked and at-risk points are shown separately. Judged clues can be reviewed. After three rounds, the results show the top three places, including ties.

The playable categories, cards, questions and answers are in `src/content/bank.json`. It contains 1,117 distinct fields in 16 categories, including Latvia, Bonn, Games & play, Wild surprises, Wordplay and Creative world. Twelve category positions have alternative cards; other positions currently have one card each. Questions can repeat between games because no previous selection is stored. The original `catalog.ts` and `imported.ts` are retained as migration references, not runtime sources. The earlier goal of 15 categories is met, but 1,500 questions is not yet met.

Picture clues are mixed into Music, Film & TV, Bonn and Wild surprises, not placed in a separate picture category. There are 29 pictured fields: 19 existing questions and 10 new animal questions on an alternative card. Select **View / Credits** to enlarge a picture or view its attribution before revealing the answer. If an image is unavailable, its English and Latvian text clue remains usable. Categories and alternative cards are drawn randomly, so pictures will not appear in every game. The target of 100 new picture questions is not yet met.

**Content review is not complete.** The UX redesign does not approve or verify question content. Facts, source relevance, accepted variants, English/Latvian translations, image-reuse evidence and difficulty stars still have open review gates; see [content review](docs/content-review.md).
Some original cards have been reassigned to the same position to prevent repeated concepts. The star levels have not been independently reviewed for difficulty.

## Run locally

Requires Node.js 24 and npm.

```powershell
npm ci
npm run dev
```

Open the address printed by Vite. The first visit opens setup; each new game announces its starting party. An active game in this tab is restored after refresh. An older or incompatible saved game opens a recovery screen and is left untouched until a new game is successfully started.

On Windows, after running `npm ci` once, double-click `start-quiz.cmd` to start the server and open the game. Keep its window open while playing. Do not open `index.html` directly in the browser: the application must be served by Vite or another web server.

The current game, selected 30-card wall, and language preference are saved in this tab's session storage after each valid action. Refreshing the same tab restores a validated game; a new game requires confirmation before replacing active progress. If browser storage is unavailable or a write fails, play continues in memory with a visible warning that refresh recovery is unavailable. No account, server save, leaderboard, permanent history, local-storage data, or unrelated browser key is used.

## Test and build

```powershell
npm test
npm run typecheck
npm run build
```

The tests cover the game rules, persistence, setup and catalog structure. Structural validation does not establish factual accuracy or translation quality. The production files are written to `dist`.

## GitLab Pages

After completing the content review, put the project in a GitLab repository and enable Pages. Run the manually triggered Pages job on the default branch. The job builds and publishes `dist`; relative asset paths support project subpaths. Actual deployment has not been performed.
