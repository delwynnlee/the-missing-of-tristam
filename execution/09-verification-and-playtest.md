# The Missing of Tristram
## 09 · Verification and playtest

The design packet already has a way of judging its work: an author, a reader and an editor; evidence a reader can point to; six criteria on a 0–3 scale; and a rule that an impossible rescue route goes back for revision whatever it scores [WS: How the agents should work] [WS: The review rubric]. This document carries that method into the build. Machines check what can be checked by machines: state, routes, timing, captions and values. People, or agents who haven't read the script, judge whether the clues are fair.

| Layer | What it proves | Runs | First milestone |
| --- | --- | --- | --- |
| Unit tests | Each ledger transition, listener rule and mechanism behaves as specified | Every push | M0 |
| Content lint | Every reference resolves; every line has a source or a TEMP tag; every critical cue has a caption and a twin | Every push | M2 |
| Walkthroughs | The paper walkthroughs and their edge cases play to the right end state | Every push | M2, all by M4 |
| Softlock search | No reachable state strands the pair | Every push | M4 |
| Visual and muted audits | Grayscale, value, marks, orientation, muted parity | Nightly; at M5 and M6 | M1 |
| Performance | Frame time and load time budgets | Nightly | M4 |
| Fresh-reader playtests | The clues are fair to someone who hasn't heard the pitch | M5, then each later rescue | M5 |

---

### Owner playtest on GitHub Pages

For each playable handoff, wait for the Pages deployment for the tested commit to succeed. Open the deployed URL in a fresh browser session, enter the intended scene and try one changed interaction. For M0, load the test room and move the carrier. Check that the assets needed for that interaction load on the hosted page. If the check fails, fix and redeploy, or report the deployment blocker. Share the verified URL, short commit SHA, and one spoiler-free instruction for what to try.

### M1 listening check

Give two first-time players the same pinned playtest with `?playtest=landing&captions=off` appended. This starts the trial with the source captions hidden. Players can enable them in the Inspector at any time. The ordinary playtest starts with captions on. Give one player laptop speakers and the other headphones. Send the game link alone so neither sees the frame notes or the expected answer. Use this prompt: “Turn sound on, whistle once, and tell me what you heard and where it came from.” Let each finish before asking what helped them place the sounds. Record their words, playback device, caption setting and build revision in the milestone pull request. If either player loses the source, record where they were looking before changing the mix or the layout.

### Walkthroughs
Each walkthrough is a command script run through the test hooks ([02](02-technical-architecture.md#debug-overlay-and-test-hooks)). It asserts the ledger at the end, the invariants throughout ([03](03-world-state-ledger.md#invariants)), and the key events along the way. W1 to W7 come straight from the continuity review's paper walkthroughs [CR: Paper walkthroughs]. The rest cover branches the build exposed.

| ID | Walk | Steps | Must end with |
| --- | --- | --- | --- |
| W1 | Direct rescue, no scroll | Pepin's: take the whistle and go; leave the scroll. Call on the landing; hear both replies; knock; meet the pair; Berta at the screen. At the sill Berta flicks the catch; `seq.jar` with the hand signal; ride; leave at street level. | `r1.pair` home by lift; `r1.streetBar` drawn; `r1.letterTalk` spring; next descent can start at the receiving door |
| W2 | Explore the cellar first | Tip the catch; look from the top step; go down; clear the jar; call the cradle to the chapel stop. Then meet the pair. | `r1.jarMoved` early; Berta's "Someone's done a morning's work." plays; no repair instruction; `seq.screenTry` still plays |
| W3 | Arrive without the whistle lesson | Skip Pepin. Knock at the chapel; Ansel teaches the call; the listener copies the knock or the later call. Lift home. | `carrier.callKnown` ansel; letter stays `pepin_table` until supper; supper plays the spring conversation |
| W4 | Retreat, then use the scroll | Meet the pair; leave by the squeeze. Next morning Pepin is washing; take the scroll. The clean strip leads to the alcove; open the portal. | `r1.nightsBelow` 1; `r1.pair` home by portal; jar and street door exactly as left |
| W5 | Name Marta at the sill | (a) Name Marta, then open the portal. (b) Name Marta, then ride the lift. (c) Open the portal at the chapel door right after meeting the pair. | (a) salt map; (b) waxed scroll, `r1.scrollWrapped`; (c) no confidence, no callback |
| W6 | Settle the letter | (a) Offer it in the chapel. (b) Carry it, hand it to Ansel at supper. (c) Carry it, give it back to Pepin. (d) Leave it with Pepin. | (a), (b) wash-day conversation; (c), (d) spring conversation; every path asks about wages; `r1.letter.at` ansel_coat |
| W7 | The clock (first half) | Finish supper; sleep. | `town.clock` mended; `town.clockPart` in Berta's apron; even tick audible from the square in the morning |
| W8 | The whole route alone | Before meeting the pair: clear the jar, ride to the bay, draw the bar. | Berta's "bit of sun" line; daylight across her sleeve |
| W9 | Listener driven off | Follow it into the recess. Later choose the house call below the sill. | No copies after the drive-off; Ansel's hand finds the carrier's; `r1.cuffButton` sewn |
| W10 | The grab | Leave the listener alone. Choose the house call below the sill. | `r1.cuffButton` lost; loose sleeve during supper; sleeve normal the next morning |
| W11 | Scroll spent alone | Take the scroll, open it on the landing before meeting the pair (Q-07). Return, rescue by lift. | `r1.scroll` spent; no Marta line offered at the sill; pair home by lift |
| W12 | Leave supper early | Walk out during the letter beat. | `r1.letterTalk` private; letter in Ansel's coat |
| W13 | Saves | Save and reload at every phase boundary of W1 and W4. | Identical ledger hash after each reload |
| W14 | Skeleton fought, or fled | (a) Collapse it on the public stair before the gap. (b) Run through the squeeze. | Stole strip on the stone in both; Berta touches it in `seq.screenTry` |
| W15 | Muted run | W1 with master volume at zero. | Every critical cue's caption and visual twin on the same tick as the sound event |
| W16 | Beaten | Let the skeleton win (Q-05). | Carrier in the churchyard; the day ends; ledger otherwise unchanged |

**Coverage.** Every row in the variant tables of [06](06-scene-implementation.md) names at least one walkthrough that reaches it. The coverage report (`__tmot.coverage()`) lists any variant no walkthrough reached, and M4 cannot close while that list is non-empty.

### Softlock search
A small model of the rescue explores every reachable combination of: where the carrier is (town, public side, landing, chapel, stair, cellar, bay), `r1.cradle`, `r1.runner`, `r1.streetBar`, `r1.scroll`, `r1.pair`, `r1.listener`, and whether the party is formed. Actions are the verbs available in each place. The search fails if any reachable state has no path to `r1.pair` home, or none back to town for the carrier. This is the build's version of the rubric's "impossible rescue route" rule [WS: The review rubric]. It runs in CI from M4.

---

### Visual audits
| Audit | Method | Pass |
| --- | --- | --- |
| Grayscale at play size | `__tmot.stage()` each frame F1–F6, plus every space in each of its ledger states; capture in grayscale at the locked play size | The editor can find the screen, both doorways, the splint, the lift loop, the latch bandage, the chip, Ansel's knuckles, the stole strip and both wipe marks [AD: road table] [07](07-art-production.md#palette-and-value) |
| Value | Luminance map of each frame; report the three brightest regions | The brightest region is the frame's designated clue ([07](07-art-production.md#palette-and-value)), or the editor records an exception |
| Marks at play distance | Capture `ogdens` after S5 at play distance | Both wipe marks legible [AD: intro] |
| Orientation | Pixel diff of each space's static layers across visits | No change in the chapel, the receiving bay or the tavern [AD: intro] |
| Muted parity | Event log of W15 | Every critical cue has its caption and twin on the same tick ([08](08-audio-production.md#muted-parity)) |

---

### Fresh-reader protocol
Used at M5, and for every later rescue before its art begins.

**Readers.** At least two per round. At least one has never seen the packet. Rotate readers between rounds, so knowledge from an earlier build can't supply a missing clue [WS: How the agents should work]. An agent can serve as a reader if it has never been given `game-docs/` or the execution documents for the rescue under test and sees only the running build.

**Setup.** The locked play size; captions on; no explanation from the observer, who only records. One extra run with the sound off. One stretch of supper with speaker names hidden.

**Pause and ask.** The observer pauses the game at these points and records the answers word for word.

| Where | Ask | Source |
| --- | --- | --- |
| After the two replies | Which whistle came from a person? What told you? | [AD: Frame 3] |
| At the lift sill, before choosing | Where is the cradle? What led you there? Whose interest would the last scroll serve? | [CR: Rubric after revision, Next reading] |
| Choosing a way home | Which way are you taking, which clue are you relying on, and what do you expect it to cost? | [WS: Four rounds of development, round 2] |
| After supper | What detail do you remember? What do you still want to find out? | [WS: Four rounds of development, round 3] |
| Supper, names hidden | Who is speaking each line? | [WS: Four rounds of development, round 3] |

**Try to break it** [WS: Four rounds of development, round 3]. Across the readers, cover: meeting things in a different order (skipping Pepin, or exploring the cellar first); distrusting a truthful witness (ignoring the reply through the door); and leaving a useful item behind (the scroll or the letter).

**Score independently, then compare.** Each reader and the observer score the six criteria 0–3 before comparing notes [WS: The review rubric]. Every score cites a moment in the build: a frame capture, a time code, or an excerpt of the event log. A score with no evidence counts as 1 at most, the "author's notes" level.

**Repair.** For each weak score, apply the smallest repair, then retest the changed beat and the later scene that depends on it [WS: Four rounds of development, round 3]. Keep an ambiguity when two readings both have evidence and both let the player act. When readers disagree about whether a clue was available, walk the route again. After two repairs that leave the same weakness, narrow the scene or defer it with its open question attached [WS: The review rubric].

**Pass (M5).** Every criterion at 2 or better; at least one at 3 with its moment named; no softlock; no severity-1 or severity-2 bug open.

### Score sheet
```text
Rescue:            Build:            Reader:            Date:
Criterion                  Score  Evidence (capture, time code or event log)
Character depth            _      ____________________________________________
World causality            _      ____________________________________________
Interest and discovery     _      ____________________________________________
Playable consequence       _      ____________________________________________
Diablo I fit               _      ____________________________________________
Continuity and fairness    _      ____________________________________________
Answers at the pause points (verbatim):
Detail remembered:                    Still wants to find out:
```

### Review note
Filed in `review/notes/` after every round, in the project's handoff format [WS: What the next team receives]:

> **Round and rescue** · **Scores with evidence** · **Strongest objection** · **Revision and retest result** · **Accepted, revise, or deferred** · **Open question and who needs the answer**

Keep it short enough that the next writer will read it.

---

### Bug severity
| Severity | Meaning | Examples |
| --- | --- | --- |
| 1 | The rescue can't be finished, or progress is lost | A softlock; a corrupt save; a crash |
| 2 | A clue is unfair, or continuity breaks | A critical cue missing its caption or twin; a caption naming the wrong source; a line offered without its evidence; a ledger fact not carried to the next scene |
| 3 | Visible but not misleading | An art seam; an animation pop |
| 4 | Polish | Timing nudges; a texture |

Severity-1 bugs block any merge. The slice can't be released (M7) with severity-1 or severity-2 bugs open.

### Performance
Measured nightly from M4 against the budgets in [02](02-technical-architecture.md#budgets): frame time in the heaviest space with all actors present, time to the first interactive room, and memory after a full W1.
