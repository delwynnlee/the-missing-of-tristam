# The Missing of Tristram
## 01 · Roadmap

The slice is built in eight milestones. Each ends on checks someone else can repeat. The order follows one rule from the design packet: a clue counts only when a reader can find it without the author's help [WS: The review rubric]. So the cathedral is built in greybox, walked by fresh readers, and only then painted.

Every milestone is built on its own branch and merged with its exit checklist in the pull request (D-15). Sizes are relative: **S** is a few sessions, **L** is the largest piece of work in the plan.

| | Milestone | What exists at the end | Size |
| --- | --- | --- | --- |
| M0 | Foundations | A deployed page, a test room, CI, replays | S |
| M1 | Greybox route | Every slice space walkable at play size; the two replies heard once | M |
| M2 | State and scenes | The ledger, saves, and scene runtime; prologue and Pepin's playable | M |
| M3 | Sound and mechanisms | Captions, the listener, the lift, the bar, the portal | L |
| M4 | The whole rescue | Every branch playable from Pepin's to supper and the morning after | L |
| M5 | Fresh-reader gate | Scores with evidence; play size locked | S |
| M6 | Art and sound | The six frames and every space in final art; recorded sound | L |
| M7 | Slice release | A build strangers can play | M |
| M8–M9 | Later movements | Built after their design rounds; see [10](10-campaign-expansion.md) | — |

```text
M0 ──► M1 ──► M2 ──► M3 ──► M4 ──► M5 ──► M6 ──► M7 ──► M8 ──► M9
        │                           ▲      ▲
        └─ art pre-production ──────┘      │   paintovers on greybox frames
           sound pre-production ───────────┘   synthesized cues → recording list
design rounds, movement 2 ─────────────────────────────► M8
design rounds, movement 3 ────────────────────────────────────► M9
```

Art and sound pre-production can start once M1 has captured the greybox frames. Final production waits for M5, because M5 may move a door.

---

### M0 · Foundations
**Goal.** A repository where every later milestone can prove it works.

**Build**
- Vite and strict TypeScript, lint and format, Vitest, Playwright, and a GitHub Actions pipeline: typecheck, lint, unit tests, content lint, scripted playthroughs, build, deploy the main build and playable milestone iterations to Pages per [02](02-technical-architecture.md#build-ci-and-deploy).
- The simulation shell: a fixed 60 Hz step, a command queue, an event log, a seeded random generator, and a versioned ledger container ([02](02-technical-architecture.md)).
- The presentation shell: one greybox test room drawn in the fixed projection, click-to-move, depth sorting of a pillar and the carrier.
- A debug overlay with a state inspector, a grayscale toggle, a speaker-name toggle and a sound log.
- Test hooks on `window.__tmot` in development and test builds only.

**Exit**
- [ ] CI passes on `main`, and the Pages address serves the test room.
- [ ] A scripted test clicks a tile and reads the carrier's new tile through the hook.
- [ ] A scripted test captures the test room in grayscale.
- [ ] Replaying a recorded command log reproduces the same ledger hash.

**Risk.** Building an engine instead of a game. Nothing goes into M0 that M1 doesn't need.

---

### M1 · Greybox route
**Goal.** Walk the oil route and the town at play size, and hear the two replies once.

**Build**
- Every slice space in greybox, with its connections, levels and traversal rules ([04](04-route-and-spaces.md)).
- Interactables as labeled blocks that highlight on hover and can be inspected.
- Camera presets for frames F1–F6 ([07](07-art-production.md#the-six-frames)).
- **The two-replies spike.** On the chapel landing: the carrier's call, a reply through the chapel door, and a copy from the stair mouth half a breath later, panned and captioned. Throwaway code is fine, but it goes through simulation events (D-04).

**Exit**
- [x] A route walk visits every connection listed in [04].
- [x] Traversal tests: Berta can pass neither the squeeze nor the maintenance stair; the skeleton can't pass the squeeze.
- [x] Greybox screenshots of F1–F6 are saved to `review/frames/greybox/`.
- [ ] Two people who weren't told the setup can say which reply came from the door, on laptop speakers and on headphones.
- [x] A play-size proposal is written under Q-17.

The [M1 pull request](https://github.com/delwynnlee/the-missing-of-tristam/pull/4) tracks the two independent listening reports.

**Risk.** The chapel landing may not fit the chapel door on the left, the stair mouth on the right, the lift sill and the screen gap in one view at play size [AD: Frame 3]. Solve it with layout in M1, not with camera movement later.

---

### M2 · State and scenes
**Goal.** Every persistent fact exists, saves, and selects the right version of a scene.

**Build**
- The ledger: types, initial values, conditions and effects ([03](03-world-state-ledger.md)).
- Saves and migrations (D-12).
- The scene runtime: held beats, walk-and-talk, choices, captions, and the speaker-name toggle ([06](06-scene-implementation.md)).
- The content lint ([02](02-technical-architecture.md#content-lint)).
- Content: the prologue P0 with TEMP lines where Q-02 is open, Pepin's worktable S1 complete, and supper S5 with every variant selectable from the debug state editor.

**Exit**
- [ ] One unit test for each transition in [03].
- [ ] The content lint passes. TEMP lines are allowed and counted.
- [ ] P0 to S1 plays through. Each letter choice and each scroll choice leaves the right ledger values and the right shelf.
- [ ] Every S5 variant plays its lines when its ledger state is set by hand.
- [ ] Save and load round-trip at every phase boundary.

---

### M3 · Sound and mechanisms
**Goal.** The cathedral behaves the same way every time.

**Build**
- Sound events, propagation between spaces, occlusion, source-named captions and synthesized placeholder sounds ([05](05-systems.md), [08](08-audio-production.md)).
- The people who answer sounds: the woman in Pepin's sickbed, Ansel, Berta.
- The listener: lurking, the intake of breath, one copy, being lured, withdrawing, being driven off, and the grab.
- The sill catch and chip, the cradle, chain, runner and jar, the street-door bar, and the portal.
- A sound view in the debug overlay that draws each event's path and the listener's state.

**Exit**
- [ ] Timing test: in walkthrough W1 the door reply starts first, and the stair copy starts one half-breath after the reply ends (500 ms ± 100 ms by default), with the same pattern.
- [ ] A unit test for each listener rule in [05](05-systems.md#the-listener).
- [ ] Mechanism tests: a pull on a jammed runner moves the cradle one notch and grinds; clearing the jar frees it; the chip rides the cradle; the bar opens from inside the receiving bay only.
- [ ] The muted-parity audit passes for every cue marked puzzle-critical in [08](08-audio-production.md).

---

### M4 · The whole rescue
**Goal.** The rescue plays from Pepin's worktable to supper and the next morning on every branch.

**Build**
- The party: Ansel and Berta, their movement limits, following and support.
- The set pieces: the squeeze and the stole, Berta at the screen, the jar and Ansel's hand, the ride, the portal handoff, the letter at supper.
- The skeleton and the minimum of combat (Q-05).
- Retreat, the dry alcove, the next day, town changes, the morning scene T1.
- S2 to S5 complete. TEMP lines remain only where a question is open.

**Exit**
- [ ] Walkthroughs W1–W16 in [09](09-verification-and-playtest.md) pass.
- [ ] The coverage report shows every variant listed in [06] reached by at least one walkthrough.
- [ ] The softlock search finds no reachable state from which the pair can't get home ([09](09-verification-and-playtest.md#softlock-search)).
- [ ] 60 fps in the heaviest greybox space on the reference laptop.

---

### M5 · Fresh-reader gate
**Goal.** Confirm on screen what the critic confirmed on paper.

**Build.** Repairs only. Run the protocol in [09](09-verification-and-playtest.md#fresh-reader-protocol).

**Exit**
- [ ] At least two fresh readers at the locked play size with captions on, one of whom has never seen the packet. One further run with the sound off.
- [ ] All six criteria score 2 or better with evidence from the build, and at least one scores 3 with the moment named.
- [ ] Each weak score has its smallest repair applied and retested, along with the later scene that depends on it [WS: Four rounds of development].
- [ ] Q-10, Q-16 and Q-17 are answered, and D-06 is locked.
- [ ] A review note in the project's handoff format is filed.

If the same weakness survives two repairs, narrow the scene or defer it with its open question attached, as the rubric directs [WS: The review rubric].

---

### M6 · Art and sound
**Goal.** The slice looks and sounds like the art direction.

**Build.** Follow [07](07-art-production.md) and [08](08-audio-production.md): the six frames first, then every space and state variant, the characters and their performance beats, recorded sound, the mix, and voices if cast.

**Exit**
- [ ] The editor signs off F1–F6 against [AD: Six frames to draw first].
- [ ] The grayscale, value and muted audits in [09] pass.
- [ ] Both wipe marks on the slate read at play size after the camera pulls back [AD: intro].
- [ ] No placeholder art remains anywhere a player can walk.

---

### M7 · Slice release
**Goal.** A build strangers can play.

**Build.** Settings for caption size, volume groups and key bindings; title and credits; save robustness; a performance pass; bug fixing to the release bar.

**Exit**
- [ ] No open severity-1 or severity-2 bugs ([09](09-verification-and-playtest.md#bug-severity)).
- [ ] The content lint counts zero TEMP lines, or every remaining one is tied to an accepted open question.
- [ ] A final review note with scores, the strongest objection, and the moment worth preserving [WS: What the next team receives].
- [ ] A tagged release on Pages.

---

### M8 and M9 · The later movements
Each movement first goes through design rounds one to four. The build then appends an execution delta to documents 03 to 09 (new state, spaces, systems, assets, cues and walkthroughs) and runs M1 to M7 again in compressed form. [10](10-campaign-expansion.md) lists what each movement needs and which slice decisions it depends on.

---

### What would change this plan
- **The spike fails.** If people can't tell the door reply from the copy at play size in M1, the presentation of the clue changes before M2 begins. Raise it with the designers, with recordings.
- **The softlock search finds a trap.** An impossible rescue route goes back to the designers whatever its scores [WS: The review rubric].
- **M5 moves geography.** Art pre-production stays limited to paintovers until M5 closes, so this costs days rather than weeks.
- **A second rescue is accepted early.** Run its design rounds in parallel with M3 to M5. Don't build it until M5 closes (D-01).
