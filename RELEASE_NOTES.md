# The Missing of Tristram — Release notes

## M0 · Foundations — Released December 2, 2026

The first browser playtest opens in a single cathedral room. Click a floor tile to move the charcoal carrier. The carrier finds a path around the pillar and passes behind or in front of it as they walk. Turn sound on to hear footsteps, or open the Inspector to see them in the sound log and try the room in grayscale.

**Try it:** Click a tile on the far side of the pillar. Can you follow the carrier as they pass behind it? [Play M0 at revision `e43e98c`](https://delwynnlee.github.io/the-missing-of-tristam/playtest/e43e98c1479bb05fccdf47da5b72475259b27c05/)

**Scope and verification.** This build covers movement, depth and readability in the test room. The rescue route starts in M1. Browser tests checked click-to-move and grayscale rendering, a replay test reproduced the same final game state, and movement was verified on the deployed Pages build. [Merged changes](https://github.com/delwynnlee/the-missing-of-tristam/pull/2) · [CI results](https://github.com/delwynnlee/the-missing-of-tristam/actions/runs/46917527420)

## Upcoming milestones — Unreleased

These are draft summaries from the roadmap. Replace each row with dated notes about the tested build when that milestone ships. [Milestone roadmap](execution/01-roadmap.md) · [Later movements](execution/10-campaign-expansion.md)

| Milestone | Planned playtest focus |
| --- | --- |
| M1 · Greybox route | Walk from town to the chapel and listen for the two replies at the landing. |
| M2 · State and scenes | Play the opening at Ogden’s and the visit to Pepin. Check which choices survive a save and reload. |
| M3 · Sound and mechanisms | Follow sound and captions through the cathedral. Try the lift, street door and Town Portal scroll. |
| M4 · The whole rescue | Bring the missing villagers home and see what carries through supper into the following morning. |
| M5 · Fresh-reader gate | Have first-time players judge whether the clues read at play distance. Record their findings and any resulting revisions. |
| M6 · Art and sound | Revisit the rescue with finished room art and recorded sound. Check whether the clues still read with audio muted. |
| M7 · Slice release | Play the first rescue from a fresh start in the release build. |
| M8 · The people who slept on the stair | Follow the search to Odo’s sealed stair and the villagers missing from the tavern slate. |
| M9 · What the axle cost | Return to the iron gate for Marta and see how earlier rescues shape the homecoming. |
