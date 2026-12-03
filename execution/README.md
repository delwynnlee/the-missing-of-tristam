# The Missing of Tristram
## Execution plan

These documents turn the design packet into a plan for building the game. They don't change the story. They say what to build first, in what order, how to tell when each piece works, and which questions the build will put back to the designers.

M0 established movement in a single room. M1 opens the route for a listening playtest. [Playtest releases](../RELEASE_NOTES.md)

The first target is a vertical slice: the prologue at Ogden's, the rescue of Ansel and Berta (*The Good Bandages*), supper, and the next morning. It is built in greybox first, so fresh readers can test the clues at the intended camera angle, as the continuity review asks [CR: Rubric after revision]. Final art and sound follow. The second and third movements are mapped in [10](10-campaign-expansion.md) and wait for their own design rounds.

### Read in this order

| | Document | What it answers | First needed |
| --- | --- | --- | --- |
| 00 | [Decisions and open questions](00-decisions-and-open-questions.md) | What is decided, what was assumed to get started, what the build needs from design | Always |
| 01 | [Roadmap](01-roadmap.md) | Milestones M0–M9 and the checks that close each one | Always |
| 02 | [Technical architecture](02-technical-architecture.md) | How the code is organized so state, sound, captions and pictures always agree | M0 |
| 03 | [World-state ledger](03-world-state-ledger.md) | Every fact that persists between visits, what changes it, and how the player notices | M2 |
| 04 | [Route and spaces](04-route-and-spaces.md) | The oil route and the town as buildable spaces, with traversal rules and framing | M1 |
| 05 | [Systems](05-systems.md) | Behavior of movement, sound, the listener, the lift, the portal, the party, combat and time | M3 |
| 06 | [Scene implementation](06-scene-implementation.md) | Each scene as beats, choices and variants, traced to the script | M2 |
| 07 | [Art production](07-art-production.md) | The six frames as checklists, asset and state lists, visual audits | M1, then M6 |
| 08 | [Audio production](08-audio-production.md) | Cue list, the listener's sound rules, captions, the mix | M3, then M6 |
| 09 | [Verification and playtest](09-verification-and-playtest.md) | Walkthrough tests, audits, the fresh-reader protocol, bug severity | M1 onward |
| 10 | [Campaign expansion](10-campaign-expansion.md) | Movements two and three: dependencies, new systems, the gate crew | After M7 |
| 11 | [Agent workflow](11-agent-workflow.md) | Roles, the session routine, handoff notes | Always |

### Design sources
- [Pitch](../the-missing-of-tristram.md)
- [Characters](../characters.md)
- [Worldbuilding scope](../worldbuilding-scope.md)
- [Story treatment](../game-docs/story-treatment.md)
- [First rescue script](../game-docs/first-rescue.md)
- [Art and sound direction](../game-docs/art-direction.md)
- [Continuity and editorial review](../game-docs/continuity-and-review.md)

### Source shorthand

| Short | Document | How sections are named |
| --- | --- | --- |
| PITCH | [the-missing-of-tristram.md](../the-missing-of-tristram.md) | — |
| CH | [characters.md](../characters.md) | By character: `[CH: Berta]` |
| WS | [worldbuilding-scope.md](../worldbuilding-scope.md) | By heading: `[WS: The review rubric]` |
| ST | [story-treatment.md](../game-docs/story-treatment.md) | `intro`, then `M1` first movement, `M2` second, `M3` last |
| FR | [first-rescue.md](../game-docs/first-rescue.md) | `§1` Pepin's worktable to `§5` Supper; "stage directions" means the italic lines |
| AD | [art-direction.md](../game-docs/art-direction.md) | `intro`, the `road table`, `Frame 1`–`Frame 6`, Costume and performance, Sound below the floor |
| CR | [continuity-and-review.md](../game-docs/continuity-and-review.md) | Walk the oil route, the `ledger` ("Keep these facts between visits"), Paper walkthroughs, Critic's pass, Rubric after revision |

### IDs used across the documents

| ID | Meaning | Defined in |
| --- | --- | --- |
| `D-01` | Decision | [00](00-decisions-and-open-questions.md) |
| `X-01` | Disagreement between design sources | [00](00-decisions-and-open-questions.md) |
| `Q-01` | Open question | [00](00-decisions-and-open-questions.md) |
| `M0` | Milestone | [01](01-roadmap.md) |
| `r1.scroll`, `town.clock` | Ledger entry | [03](03-world-state-ledger.md) |
| `chapel_landing` | Space | [04](04-route-and-spaces.md) |
| `P0`, `S1`–`S5`, `T1` | Scene | [06](06-scene-implementation.md) |
| `F1`–`F6` | Key frame | [07](07-art-production.md) |
| `snd.call.house` | Sound cue | [08](08-audio-production.md) |
| `W1` | Walkthrough test | [09](09-verification-and-playtest.md) |

### Status tags
Every requirement carries one of four tags (D-08). **Established** is project canon. **Proposed** is written in `game-docs/` and built as written. **Default** was chosen here so work could continue, and designers may overrule it. **Open** needs an answer and always names a Q-number.

### Working rules
1. **Design documents win.** If an execution document disagrees with `game-docs/`, follow the design document and log the conflict in [00](00-decisions-and-open-questions.md) (D-07).
2. **The ledger comes first.** Anything a player could notice on a later visit gets a ledger entry before it gets code or art.
3. **A default is not an answer.** Build on it, but leave its Q-number in the code comment, the content file and the test.
4. **TEMP is allowed and counted.** Placeholder lines and art are tagged TEMP. The content lint reports them, and the release (M7) needs the count at zero or each one accepted.
5. **Keep the change log.** One line per change that alters a decision, a ledger entry, a space or a scene.

### Change log

| Date | Change |
| --- | --- |
| 2026-12-02 | First version of the execution series (00–11). |
| 2026-12-02 | D-02 requires a verified GitHub Pages link for every playable iteration, starting with the M0 test room. |
| 2026-12-02 | Owner selected the TypeScript and Canvas 2D concept as the visual target for D-03 and art production. |
| 2026-12-03 | M1 adds the playable greybox route, six staged views, a Q-17 play-size proposal and the two-player listening check. |
