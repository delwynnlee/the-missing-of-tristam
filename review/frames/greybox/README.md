# M1 greybox frames

These six captures show the 960 × 540 play surface at one logical pixel per image pixel. Each comes from an Inspector preset. F3 holds the tick when the second reply starts, with the same two caption lines that appear in play.

| Frame | What to look for |
| --- | --- |
| [F1 · The second cup](F1-second-cup.png) | Find the letter and cups on Pepin’s worktable, then locate the bed to the left. |
| [F2 · The squeeze](F2-squeeze.png) | Compare the carrier’s shoulder with the skeleton and the opening in the stone screen. |
| [F3 · The two replies](F3-two-replies.png) | Locate the latch, stair mouth, screen and lift sill from the carrier’s calling position. |
| [F4 · Six jars](F4-six-jars.png) | Follow Berta’s hand to the screen and compare her splinted leg with the gap. |
| [F5 · The ride](F5-ride.png) | Find the three riders on the cradle and the chain at its side. |
| [F6 · Chalk on the mug](F6-chalk-on-the-mug.png) | Find Berta’s mug, then the slate and clock behind her. |

To reproduce the set from the repository root, install the project dependencies and the Playwright browser, then run the capture suite.

```sh
npm ci
npx playwright install chromium
WRITE_GREYBOX_FRAMES=1 npm run test:e2e -- frames.spec.ts
```

With an existing Chromium installation, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable. The test freezes the browser clock, stages each frame and verifies its location before capture. Ordinary test runs attach the images to the Playwright report. The environment flag also writes them into this directory.
