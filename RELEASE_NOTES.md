# The Missing of Tristram — Release notes

## M1 · Greybox route — Playtest released December 3, 2026

Start in Tristram’s town square and walk the oil route down to the cellar. You can examine the marks on the choir screen, try the lift from its three stops, and find a second way back to the churchyard. The Inspector has six staged views for reviewing the rescue at play distance.

**Try it.** Open the landing playtest, turn sound on and press **Whistle** once. Where did the sounds come from? [Try the listening check](https://delwynnlee.github.io/the-missing-of-tristam/playtest/d54aa2575b124072201160325f94af17f4eb24f1/?playtest=landing&captions=off) · [Play with captions](https://delwynnlee.github.io/the-missing-of-tristam/playtest/d54aa2575b124072201160325f94af17f4eb24f1/?playtest=landing) · [Explore from town](https://delwynnlee.github.io/the-missing-of-tristam/playtest/d54aa2575b124072201160325f94af17f4eb24f1/)

**Scope and verification.** The art is greybox and the whistle is synthesized. Saves and scripted conversations start in M2. Tests covered all twelve route connections, the splint and skeleton restrictions, replay, and the timing of the replies. The deployed build was checked in desktop and phone-sized browsers at revision `d54aa25`. The listening trial with two first-time players is open. [Six greybox frames](review/frames/greybox/) · [M1 review and listening results](https://github.com/delwynnlee/the-missing-of-tristam/pull/4)

## M0 · Foundations — Released December 2, 2026

The first browser playtest opens in a single cathedral room. Click a floor tile to move the charcoal carrier. The carrier finds a path around the pillar and passes behind or in front of it as they walk. Turn sound on to hear footsteps, or open the Inspector to see them in the sound log and try the room in grayscale.

**Try it:** Click a tile on the far side of the pillar. Can you follow the carrier as they pass behind it? [Play M0 at revision `e43e98c`](https://delwynnlee.github.io/the-missing-of-tristam/playtest/e43e98c1479bb05fccdf47da5b72475259b27c05/)

**Scope and verification.** This build covers movement, depth and readability in the test room. The rescue route starts in M1. Browser tests checked click-to-move and grayscale rendering, a replay test reproduced the same final game state, and movement was verified on the deployed Pages build. [Merged changes](https://github.com/delwynnlee/the-missing-of-tristam/pull/2) · [CI results](https://github.com/delwynnlee/the-missing-of-tristam/actions/runs/46917527420)

## Upcoming milestones — Unreleased

These are draft summaries from the roadmap. Replace each row with dated notes about the tested build when that milestone ships. [Milestone roadmap](execution/01-roadmap.md) · [Later movements](execution/10-campaign-expansion.md)

| Milestone | Planned playtest focus |
| --- | --- |
| M2 · State and scenes | Play the opening at Ogden’s and the visit to Pepin. Check which choices survive a save and reload. |
| M3 · Sound and mechanisms | Follow sound and captions through the cathedral. Try the lift, street door and Town Portal scroll. |
| M4 · The whole rescue | Bring the missing villagers home and see what carries through supper into the following morning. |
| M5 · Fresh-reader gate | Have first-time players judge whether the clues read at play distance. Record their findings and any resulting revisions. |
| M6 · Art and sound | Revisit the rescue with finished room art and recorded sound. Check whether the clues still read with audio muted. |
| M7 · Slice release | Play the first rescue from a fresh start in the release build. |
| M8 · The people who slept on the stair | Follow the search to Odo’s sealed stair and the villagers missing from the tavern slate. |
| M9 · What the axle cost | Return to the iron gate for Marta and see how earlier rescues shape the homecoming. |
