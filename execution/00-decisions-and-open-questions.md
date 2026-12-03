# The Missing of Tristram
## 00 · Decisions and open questions

This file holds what the build has decided, what it assumed in order to start, and what it needs from the designers. The other execution documents point here rather than restating a decision. When a decision changes, edit it here, say what it reopens, and add a line to the change log in the [index](README.md).

Source shorthand such as `[FR§4]` is defined in the [index](README.md#source-shorthand).

---

### Decisions

#### D-01 · Build one rescue first
**Decision.** The first deliverable is a vertical slice: the prologue at Ogden's, *The Good Bandages* from Pepin's worktable to supper, and the morning after. The second and third movements are planned in [10](10-campaign-expansion.md) and stay unbuilt until their design rounds finish.
**Why.** The scope document starts with one rescue small enough to walk through aloud [WS: Where to begin]. It is the only rescue with a script, staging notes and a continuity pass [FR, AD, CR]. The continuity review still wants "a fresh reader at the intended camera angle" [CR: Rubric after revision]. Only a build can supply that.
**Reopen if** the designers accept a second rescue before the slice reaches M5.

#### D-02 · Desktop browser first
**Decision.** Ship a static web build on GitHub Pages, played with mouse and keyboard at 16:9. Starting with the M0 test room, deploy every playable iteration to GitHub Pages for the owner to playtest, including milestone-branch builds before merge and fixes after feedback. Each handoff includes a verified link to the exact revision. Touch and controller support come after the slice.
**Why.** A link anyone can open makes fresh-reader playtests cheap (D-05). Fixed-camera click-to-move suits a mouse, as it did in *Diablo I*.
**Reopen if** the target becomes a native mobile or console release, or readers can't be recruited online.

#### D-03 · TypeScript and Canvas 2D
**Decision.** Use strict TypeScript for the simulation and a custom HTML Canvas 2D renderer for the game. Vite produces the static Pages build. Draw rooms in fixed isometric layers, with depth-sorted character sprites and authored lighting. Web Audio and captions consume the same simulation events. Use Vitest for logic and Playwright for browser walkthroughs and screenshots.
**Why.** The small fixed-camera rooms let the artist place a readable clue down to the pixel. A strip of linen can move on the latch while the rest of the chapel stays still. The browser build can deliver each iteration directly to the owner through GitHub Pages.
**Reopen if** the six key frames in [07](07-art-production.md) can't hold 60 fps on the reference laptop in Canvas 2D, or the art team needs an editor-driven tilemap workflow. Evaluate Tiled with PixiJS or Phaser at that point.

#### D-04 · The simulation decides what can be perceived
**Decision.** A deterministic simulation owns all game state and emits events. The renderer, the mixer and the captions are three views of those events. Presentation code may not start a sound, caption or visual cue on its own.
**Why.** The first rescue turns on a copied whistle. That is fair only if a player reading captions, or playing with the sound off, gets the same information [AD: Sound below the floor] [AD: Frame 3]. One event source makes that parity testable.

#### D-05 · Greybox, then readers, then paint
**Decision.** Build the whole slice in greybox, with flat palette-coded shapes and synthesized sounds. Run the fresh-reader gate (M5) before any final art or recorded sound.
**Why.** The rubric credits only evidence a reader can point to [WS: The review rubric]. The critic's pass found three weak beats on paper [CR: Critic's pass]. A playable greybox is the next cheapest place to find the fourth.

#### D-06 · Fixed camera and play size
**Decision.** Fixed 2:1 dimetric projection with no camera rotation. A logical frame of 960×540, scaled to the window. Floor tiles 64×32 at 1×. Art is authored at 2× so a held story beat can push in without blurring. All of these numbers are build defaults until M5 locks them (Q-17).
**Why.** The art direction composes for one fixed view at ordinary play distance, and keeps the chapel, receiving bay and tavern in the same orientation on every visit [AD: intro]. The grayscale tests mean nothing until "intended play size" is a single fixed thing [AD: The road from supper to the cellar].

#### D-07 · Which document wins
When sources disagree, follow this order. The execution documents never override a design document; a conflict becomes a row in the discrepancy table below.

| Question | Governing source |
| --- | --- |
| What happens in a scene | [first-rescue.md](../game-docs/first-rescue.md), as revised after the critic's pass → [story-treatment.md](../game-docs/story-treatment.md) → [characters.md](../characters.md) |
| A fact about *Diablo I* | The sources cited in [characters.md](../characters.md), plus any the editor adds |
| Staging, performance, sound | [art-direction.md](../game-docs/art-direction.md) |
| What persists between visits | [continuity-and-review.md](../game-docs/continuity-and-review.md) |
| How the build is organized | These execution documents |

#### D-08 · Status tags
Every requirement in the execution documents carries one of four tags.

| Tag | Meaning |
| --- | --- |
| **established** | Project canon per the story treatment: the premise, the ten biographies, the closing rescue. |
| **proposed** | Scenes, geography and choices written in `game-docs/`. Build them as written. |
| **default** | Chosen here so work can continue. Designers may overrule it without discussion. |
| **open** | Needs an answer. Always paired with a Q-number below. |

#### D-09 · Original assets only
**Decision.** Every image, sound and piece of music is made for this project. Nothing is extracted from *Diablo I*'s data files. No logo, interface or character design from the original is traced or copied. Reference boards for mood are fine; reproductions are not.
**Why.** The design packet borrows people, places and practices from *Diablo I* and cites each one [CH]. The assets should be just as clear about what is borrowed and what is new.

#### D-10 · The carrier
**Decision.** The player names the carrier and picks from a few appearance presets. The carrier's lines are captioned and unvoiced.
**Why.** "The player chooses yours" [CH: carrier]. "Keep the head and voice open to the player's choice of identity" [AD: Costume and performance].
**Reopen with** Q-11.

#### D-11 · Time passes between descents
**Decision.** Time runs in days. Each day has a morning in town, an optional descent, and an evening in town. Coming back to town ends the day. The evening plays any homecoming or supper; the next morning applies town changes.
**Why.** "Let one of those decisions already have taken effect each time the tavern door opens" [ST: intro]. On the retreat branch Pepin is washing "yesterday's bandages" [FR§4].
**Reopen with** Q-06.

#### D-12 · Saves
**Decision.** Autosave at every phase boundary: morning, descent start, evening. One player slot, plus named debug slots in development builds. Saves are versioned JSON with a migration for each schema change.

#### D-13 · Captions are part of the design
**Decision.** Captions are on by default. Every spoken line, and every sound a choice depends on, gets a caption naming its source as the carrier would place it. Speaker names can be hidden for reader tests.
**Why.** The art direction supplies caption text and requires the source to be named from any tile [AD: Frame 3]. Round three asks readers to hear key lines without speaker names [WS: Four rounds of development].

#### D-14 · Dependencies
**Decision.** No runtime dependencies at the start. Adding one needs a line here: what it replaces, its size, and how to take it out again.

#### D-15 · Repository layout and branches
**Decision.** Code lives at the repository root in `src/`, `tests/`, `tools/` and `public/`. Build work treats `game-docs/` and the root design files as read-only. Each milestone is built on its own branch and merged by pull request, with the milestone's exit checklist in the description.

---

### Discrepancies found while planning

| ID | Where | What differs | Default until answered | Owner |
| --- | --- | --- | --- | --- |
| X-01 | [ST: M1] vs [FR§5], [AD: road table] | Berta wipes her name "from a chair" in the treatment, from a stool in the script and art direction. | Stool. | Editor |
| X-02 | [CH: Pepin] vs [FR§1] | In the biography Pepin asks the carrier to take the letter, puts it away if they offer to explain the delay, and later practices his lines at Ogden's. In the revised script the carrier chooses and the practice beat is gone. | Follow [FR§1] (D-07). Keep the practice beat as a candidate (Q-14). | Narrative |
| X-03 | [FR§3], [FR§5], [CR: ledger] | When Ansel opens the letter in the chapel and Berta carries it home, the supper table doesn't say which column plays. | Ansel raises the delay (the wash-day column), because he received it from the carrier. | Editor, Q-03 |
| X-04 | [FR§1], [CR: Rubric after revision] | The scroll is "his last Town Portal scroll", and the rubric credits "Pepin's town practice" with "a single portal". In *Diablo I* Adria is the only villager who sells scrolls; Pepin sells healing and resurrection scrolls ([Diablo Wiki, D1 NPCs](https://diablo2.diablowiki.net/Zhar)). | Treat it as Pepin's own scroll. Nothing implies he sells them. | Editor, Q-18 |
| X-05 | [FR§1], [ST: M3] | In *Diablo I* a town portal stays open until its caster goes through and back ([Diablo Wiki, Portals](https://diablo.fandom.com/wiki/Portals)). This scroll works once, toward town only. | Follow the design and record the change under *Diablo I* fit. | Editor, Q-18 |

---

### Open questions

The build proceeds on the default in each row. "Blocks" names the milestone that can't close until the question is answered.

| ID | Question | Why it matters | Default meanwhile | Answers | Blocks |
| --- | --- | --- | --- | --- | --- |
| Q-01 | Which names are on Ogden's slate at the start, in what order, and in whose hand? | The slate is the first thing the player writes on and the last thing turned around [ST: M1] [ST: M3, Last image]. Its art needs real names. | Marta, Ansel, Berta, Odo, the lamp keeper and the son in the coat [CH: carrier] [CH: Lazarus], the last two under TEMP names. | Narrative | M6 |
| Q-02 | The prologue needs lines the packet doesn't script: Ogden asking for names, other villagers adding theirs, the chair by the fire, the father asking about his son's coat, and whatever points the carrier toward Pepin. | [ST: M1] and [CH: carrier] describe these beats without dialogue. | TEMP lines, kept to the minimum needed to reach Pepin's. | Narrative | M4 |
| Q-03 | See X-03. | Supper is the payoff of the letter thread [CR: Paper walkthroughs, Settle the letter]. | Wash-day column. | Editor | M4 |
| Q-04 | Is the strip of stole always on the screen when Berta reaches through? What if the skeleton never reaches the gap, or is destroyed first? | Berta's hand finds the strip on the return [AD: Frame 2] [FR§3]. | The strip always ends up on the stone: it tears when the skeleton pulls free of the gap, or snags there if the skeleton is collapsed first ([05](05-systems.md#the-skeleton)). | Design | M4 |
| Q-05 | What does the carrier fight with, and what happens when the carrier is beaten? | "Turn and fight or keep moving" [FR§2] needs a verb and a failure state. | An improvised strike. A beaten carrier comes to in the churchyard and the day ends. | Design | M4 |
| Q-06 | How many nights pass before Pepin's scene, and does every retreat cost a night? Berta says she has had "two days" [FR§5]; a retreat adds one. | The calendar decides which town changes a player can see [WS: Where to begin, Tristram between descents]. | D-11. Berta's line keeps "two days" only when no retreat occurred; the retreat branch needs a variant (TEMP). | Narrative | M4 |
| Q-07 | Can the scroll be opened before the pair is found, and who goes through? | Pepin says it brings "the lot of you" back once [FR§1]. Nothing in the systems stops the carrier opening it alone. | Allowed. Only people within reach go through. The scroll is spent. | Design | M3 |
| Q-08 | What sum does Pepin name, and what does Ansel answer after breakfast? | Ansel braces Marta at the gate [ST: M3], so his choice can't take him to Kingsport before the finale. | Unscripted. Ansel stays in Tristram through the finale. | Narrative | M8 |
| Q-09 | Does Berta's salt map of the shaft pay off in the last movement? | She says a cart can go up the shaft "in case Marta needs it" [FR§5]. The finale as written never uses the lift [ST: M3]. | Map recorded in state; no payoff yet. | Narrative | M9 |
| Q-10 | Which sounds does the listener copy, how hard must it be pursued before it leaves, and does it exist after this rescue? | Its behavior must be reliable enough to test [WS: Where to begin, The cathedral as a place of dread] [CR: ledger]. | See [05: The listener](05-systems.md#the-listener). Scoped to rescue 1. | Design, after M5 | M5 |
| Q-11 | How is the carrier's identity presented: presets, pronouns, any voice? | D-10. | Three appearance presets, name entry, no voice. No pronoun setting, because no scripted line in the slice refers to the carrier in the third person. | Design, art | M6 |
| Q-12 | Revisit lines that the packet implies but doesn't write: Pepin on the morning after a retreat, Ogden between descents, the pair in the dry alcove, and Berta's "I can do the lift" when no scroll is carried. | [FR§4] and [ST: intro] imply these states without writing them. | TEMP lines; Berta's line plays only its first sentence. | Narrative | M4 |
| Q-13 | When does Garda's apron and supper-book discovery play? | It bridges into the second movement [ST: M1] [ST: M2]. | The first morning after rescue 1 (scene T1), as the slice's closing hook. | Narrative | M7 |
| Q-14 | Keep Pepin's practice beat from the biography as a town scene when he keeps the letter? | X-02. It would give the player a way to hear him rehearse before supper. | Not built. | Narrative | — |
| Q-15 | How does Berta, splinted, reach the outer landing for the finale? | She calls the halt from there [ST: M3]. | Planned in [10](10-campaign-expansion.md). | Level design | M9 |
| Q-16 | Does Berta's attempt at the screen always play? | [CR: Paper walkthroughs] says her injury "still changes how the player sees the screen" even when the cellar was explored first. | It plays the first time the party reaches the chapel landing. | Design | M4 |
| Q-17 | Final play size and camera distance. | D-06. | Keep the M1 play size through M4. See the proposal below. | Art, build | M5 |
| Q-18 | Canon handling of the scroll (X-04, X-05). | The rubric scores *Diablo I* fit on sourced facts [WS: The review rubric]. | As in X-04 and X-05. | Editor | M7 |

### Q-17 · M1 play-size proposal

Use a 960×540 logical canvas and 64×32 floor tiles for the first rescue. Review the six [greybox frames](../review/frames/greybox/) at 960×540 CSS pixels on a laptop at browser zoom 100%. Keep the same camera axes on return visits. In portrait, fit the room’s floor and controls to the available width. The narrow rooms can shed empty margins without changing the viewing angle.

F3 is the deciding view. The floor anchors for the chapel door and the stair mouth sit 288 logical pixels apart. A player standing on the landing can see both, with the lift sill and screen gap in the same frame. F2 and F4 give a second check: a healthy shoulder fits the opening that stops a straight splint. During reader sessions, record the displayed canvas size and any landmark the player had to hunt for. Revisit the layout if either sound source falls outside the player's attention at ordinary play distance. Art and build can lock the camera after the M5 reader round.
