# The Missing of Tristram
## 06 · Scene implementation

Each scene in the slice, broken into the beats, choices and variants the scene runtime plays ([02](02-technical-architecture.md#data-shapes)). The script stays the source of every line. This document identifies lines by their opening words and says when each plays and what it changes. Content files carry the full text with a `src` reference such as `FR§4`, and the content lint flags any line without one ([02](02-technical-architecture.md#content-lint)).

Governs M2 and M4. Ledger names are from [03](03-world-state-ledger.md); set pieces from [05](05-systems.md#set-pieces).

| Scene | Source | Mode | Set pieces | Frames |
| --- | --- | --- | --- | --- |
| P0 · The seat by the fire | [ST: M1] [CH: carrier] | Held, then walk | `seq.gateDrop` | — |
| S1 · Pepin's worktable | [FR§1] | Held opening, then walk-and-talk | — | F1 |
| S2 · The crooked screen | [FR§2] | Free play | `seq.squeeze` | F2 |
| S3 · Two replies | [FR§3] | Free play, then held meeting | `seq.screenTry` | F3, F4 |
| S4 · The way home | [FR§4] | Walk-and-talk with held beats | `seq.jar`, `seq.ride`, `seq.portal` | F5 |
| S5 · Supper | [FR§5] | Walk-and-talk with held beats | `seq.letter` | F6 |
| T1 · The morning after | default | Walk | — | — |

**Line IDs.** `S4-07` is the seventh line of S4 in script order. Carrier lines are choices and take the ID of the choice: `S4-C2a`. A variant's lines are numbered within the variant: `S3-letter-02`.

---

### P0 · The seat by the fire
**Trigger** a new game. **Present** the carrier, Marta (her hand only), Ogden, villagers.

1. `seq.gateDrop`: the gate drops; Marta's palm leaves a print on the carrier's dusty shoulder; cut on the sound of the blow to Ogden chopping a loaf [ST: M1].
2. Ogden turns the supper slate around. The player writes Marta's name on the clean side [ST: M1]. The carrier gives her name first [CH: carrier]. → `town.slate`
3. Ogden asks for the carrier's own name: name entry and appearance preset [CH: carrier] (D-10). → `carrier.name`, `carrier.preset` · *line TEMP, Q-02*
4. Others add names: "Someone else has a name, and then someone else does" [ST: intro]. · *roster Q-01, lines TEMP*
5. The chair by the fire: Ogden saves it; people ask the carrier's opinion; the man who once snapped his fingers calls the carrier brave, then asks about his son [CH: carrier]. · *Not built until Q-02 is answered. If built, the choice needs a ledger entry, because what the carrier tells him is an obligation someone will remember.*
6. Something points the carrier toward Pepin's. · *TEMP, Q-02*
7. Sleep. → morning of day 2.

---

### S1 · Pepin's worktable
**Trigger** entering `pepins` for the first time. **Present** Pepin, the woman in the sickbed. **Opening** is held on F1.

| # | Beat | Writes |
| --- | --- | --- |
| 1 | *Two cups, one beside the empty stool; the wet ring on the letter; he dabs at the address with his cuff* | — |
| 2 | Pepin: "I wrote that in the spring…" | — |
| 3 | *The drawer where the bandage roll should be; the tin whistle* | — |
| 4 | Pepin: "Ansel went down with Berta…" | — |
| 5 | Pepin's call; from the sickbed, the answer, long, short, short; he turns, delighted; she pulls the blanket over her head [AD: Frame 1] | — |
| 6 | Pepin: "Woke her up often enough with that…" and hands over the whistle | `carrier.callKnown` → `pepin`; `whistle` |
| 7 | **Choice C1** (below) | `r1.letter.at` |
| 8 | At the door Pepin offers his last scroll: "This'll bring the lot of you back. Once." **Choice C2** (below) | `r1.scroll` |

| Choice | Option | Response | Writes |
| --- | --- | --- | --- |
| C1 | "Shall I take the letter?" | "He'd earn a wage there." He holds it out by the dry corner. | `r1.letter.at` → `carrier`; `letter` |
| C1 | "Does he know when you wrote it?" | "He thinks I'm still considering." He puts it away. "I'll have to be the one…" | `r1.letter.at` → `pepin` |
| C1 | *Take the whistle and go.* | He tucks the letter into his apron. | `r1.letter.at` → `pepin` |
| C2 | *Take the scroll* | A pale strip shows on the dusty shelf. | `r1.scroll` → `carried`; `scroll` |
| C2 | *Leave it* | Pepin rolls it up again. | — |

**Later visits.** While the scroll is on the shelf, it can be taken; it's the only one [CR: ledger]. On the morning after a night with the pair below, Pepin is washing yesterday's bandages [FR§4]. Both need short lines · *TEMP, Q-12*.

---

### S2 · The crooked screen
**Trigger** entering `public_stair`. Mostly systemic ([05](05-systems.md)).

- The trefoil broken out of the screen, and the charcoal smear under its lip that the carrier recognizes [FR§2]. Inspectable.
- `seq.squeeze` (F2): turn a shoulder; the skeleton follows as far as its shoulders fit; fight or keep moving; the stole stays caught. → `r1.stole`
- On the landing: the chapel door on the left, the lift sill on the right with its chain hanging into a square of dark, the narrow stair turning down beside it [FR§2].
- Optional: tip the sill catch. → `r1.chip`, `carrier.knows: heard_wood_below`
- Optional: from the top step, the curved shard and the streak of clay. → `carrier.knows: saw_jar_signs`. Going down, clearing the jar, riding up and drawing the bar are all available now. → `r1.runner`, `r1.jarMoved` → `early`, `carrier.clayOnCuffs`, `r1.cradle`, `r1.streetBar`

---

### S3 · Two replies
**Trigger** the carrier on the chapel landing before meeting the pair.

**Free play.** All systemic ([05: The listener](05-systems.md#the-listener)).
- The call: a reply through the chapel door, and half a breath later the same three notes from the stair mouth (F3). The linen on the latch stirs; grit falls from the turn [FR§3].
- Two taps on the sill: an intake of breath, then two taps from the stair.
- A pebble down the steps: the grit falls farther away.
- Pursuit drives the listener off.

**The meeting.** A knock on the chapel door brings Berta's voice: "Mind the basin…". Ansel lets the carrier in. → `r1.pairMet`

| # | Beat |
| --- | --- |
| 1 | *The basin full of drinking water; clean bandage wound inside the latch; the door closes without a sound* |
| 2 | Ansel: "The foot's warm…" |
| 3 | Berta: "Plate. I've cleaned them." |
| 4 | *She lets him finish tucking the linen over the splint. He sits on the floor. Her hand on the back of his neck.* |

| Variant | When | What changes | Writes |
| --- | --- | --- | --- |
| Missed Pepin | `carrier.callKnown` is `none` | Ansel gives the house call through his teeth and has the carrier answer it. If the listener is close enough, the sound comes back from the turn, and a tap can test it [FR§3]. | `carrier.callKnown` → `ansel` |
| Letter offered | The carrier holds the letter and chooses to offer it | Ansel opens it and counts down the margin with his thumbnail: "Twelve wash days…". He gives it to Berta for her dry pocket. Berta: "Your mother starches an edge…" | `r1.letter.at` → `berta_pocket`; `opened`; `handedBy` → `carrier` |
| In the alcove | `r1.pair` is `alcove` | The clean strip on the latch leads on; the basin under a fresh drip; Ansel's folded shirt under Berta's head [FR§4]. Greeting lines *TEMP, Q-12*. | — |
| Portal now | The scroll is carried | It can be opened as soon as the pair is found [FR§4]. Doing so skips S4's sill beats and the Marta callback [CR: Paper walkthroughs]. | via `seq.portal` |

**Leaving the chapel.** The first time the party reaches the landing, `seq.screenTry` plays (F4): Berta reaches through and touches the strip of stole, tries the turn the carrier made, a candlestick foot catches, Ansel draws breath, she takes her weight back, he waits. Berta: "I used to bring six jars up…". She points toward the sill. → `r1.screenTried` (Q-16)

---

### S4 · The way home
**Trigger** the party at the lift sill.

1. Berta points out the street door one landing overhead [FR§4].
   - Bar down: "That door opens into the churchyard…"
   - Bar drawn: daylight falls across her sleeve. "I used to love that bit of sun…"
2. With the scroll carried, two more options appear: open the portal, or "I was keeping this for Marta." → `r1.martaNamed`
3. Berta: "I can do the lift." She settles her heel into Ansel's palm. With the scroll carried she goes on: "I'd take the scroll if it were mine…" · *without the scroll, first sentence only, Q-12*
4. The way home, chosen by what the player does next:

| Situation | What plays | Writes |
| --- | --- | --- |
| Cradle at the sill, runner clear | Straight to Berta taking up the slack → `seq.ride` | — |
| Cradle elsewhere, runner clear | Call it. Berta's first pull runs smooth. If the jar was moved early, she takes in the clay on the carrier's cuffs: "Someone's done a morning's work." → `seq.ride` | `r1.cradle` |
| Runner jammed (cradle in the cellar) | Berta asks where it is · *line TEMP, Q-12*. With `heard_wood_below` the carrier can answer "I heard wood underneath us." Otherwise Berta flicks the catch and the chip falls: "There's my floor. Now look what's keeping it." Then `seq.jar` → `seq.ride` | `r1.chip`, see `seq.jar` |
| Scroll opened | `seq.portal` | `r1.scroll`, `r1.pair`, `r1.wayHome` |
| The carrier leaves without them | Ansel stays with Berta; next visit they are in the alcove | at day's end: `r1.pair`, `r1.nightsBelow` |

**Inside `seq.jar`.** A pull moves the boards an inch; clay grinds; below, a tipped oil jar rocks in the runner. Ansel stays with Berta. As the carrier starts down he leans over the sill: "Call up when you're clear." The carrier shifts the jar; the boards settle; Ansel's knuckles show white around the chain. → `r1.runner` → `clear`, `r1.jarMoved` → `during`, `carrier.clayOnCuffs`

| Choice C4 | Listener present | Listener gone |
| --- | --- | --- |
| "Wait till you see my hand." Climb and lay a palm on the sill. | Ansel watches for the hand. The jar's clink comes back from behind him. He keeps watching. | Ansel watches for the hand. |
| *Give the house call from below and come up the steps.* | The same call comes from the dark turn. Ansel reaches toward it; his cuff draws tight; Berta hauls him back by his apron; the cuff comes away with a button missing; the carrier comes up in time to catch him. → `r1.cuffButton` → `lost` | His offered hand finds the carrier's. |

→ `r1.signal` takes `hand` or `call`.

**Inside `seq.ride`.** Berta takes up the slack. Call the empty cradle from its last stop, or board it where it waits. Ansel steadies the rail; Berta seats herself and swings her splint aboard; all three ride up through the band of light (F5). The carrier hauls the loop from inside and draws the street bar if it's still down. A chair from Ogden's comes to the door [FR§4]. → `r1.cradle` → `street`, `r1.streetBar` → `drawn`, `r1.pair` → `home`, `r1.wayHome` → `lift`

**Inside `seq.portal`.** Ansel goes first and turns to receive her. Berta puts a hand through to feel for his sleeve; her other hand is still in the carrier's. The beat holds until the player lets go. The carrier may follow [FR§4]. → `r1.scroll` → `spent`, `r1.pair` → `home`, `r1.wayHome` → `portal`

---

### S5 · Supper
**Trigger** the evening the pair first comes home. **Present** Ansel, Berta, Pepin, Ogden, Garda, villagers. The carrier may leave at any point.

| # | Beat | Writes |
| --- | --- | --- |
| 1 | Ansel wipes out his name standing and turns the stool for Berta to do hers [FR§5] (X-01). Her chalk thumbprint on the mug. The clock goes tick, tick, a pause, then catches up (F6). | `town.slate`, `town.mugPrint` |
| 2 | Berta: "Can somebody reach me a screwdriver?" Ogden: "You might finish the broth first." Berta: "I've had two days…" · *variant when `r1.nightsBelow` ≥ 1, Q-06* | — |
| 3 | If Marta was named, Berta calls the carrier back before they go (callback table) | `r1.callback`, and the entries below |
| 4 | When the kitchen empties: Berta returns any letter she kept dry; or Ansel catches the eye of a carrier still holding it, at the door if they're leaving. **Choice C5**: hand it to Ansel, or give it back to Pepin in front of him. `seq.letter` gives the camera to whoever hands it across. | `r1.letter.handedBy` |
| 5 | The conversation (letter table) | `r1.letterTalk` |
| 6 | Pepin: "Will you come on rounds tomorrow?" Ansel: "What would tomorrow pay?" Pepin names a sum (Q-08). Ansel folds the letter into his coat. "I'll tell you after breakfast." | `r1.letter.at` → `ansel_coat` |
| 7 | His hand goes for the teapot; Pepin gets there first and fetches a third cup for the carrier. With the button lost, Ansel pushes his loose sleeve up before it can dip in the tea. The clock misses another beat. Ogden puts a screwdriver down beside the empty broth bowl. | `r1.supper` → `done` |

| `r1.letter.at` as supper starts | Who hands it to Ansel | Conversation | `r1.letterTalk` |
| --- | --- | --- | --- |
| `berta_pocket` | Berta returns it (Q-03) | Ansel sets it between their bowls, date uppermost: "My mother does your washing on Thursdays…" Pepin: "I know how many. I pay her." | `wash_day` |
| `carrier`, handed to Ansel | The carrier | The same | `wash_day` |
| `carrier`, given back to Pepin | Pepin | Pepin: "You were ready in the spring." Ansel: "Was I?" … "You kept finding me things to practice." Pepin: "Yes." | `spring` |
| `pepin`, or `pepin_table` if S1 never played | Pepin | The same | `spring` |
| Any, carrier gone | — | Ansel and Pepin finish in private. The outcome is the same; the player doesn't hear it. | `private` |

| `r1.martaNamed` | `r1.scroll` at supper | Callback | Writes |
| --- | --- | --- | --- |
| no | any | None | — |
| yes | `spent` | Berta sketches the oil shaft in spilled salt and marks where to call the cradle from each floor: "You can get a cart up there…" | `r1.callback` → `salt_map`; `carrier.knows: cradle_call_points` |
| yes | `carried` | Berta wraps the scroll in the waxed lining from her apron pocket: "Damp gets in everything down there." | `r1.callback` → `waxed`; `r1.scrollWrapped` |

---

### T1 · The morning after
**Trigger** the morning after S5. *(default; the script ends at supper)*

- From the square, the clock ticks evenly outside Ogden's door [AD: Frame 6].
- Ansel's answer about tomorrow's rounds · *Q-08*.
- Garda's apron and supper book, the hook into the second movement [ST: M1] [ST: M2] · *Q-13*.
- The slice ends at the slate: the names still on it, Marta's first.

---

### Lines still to be written
The content lint counts these as TEMP until a writer replaces them.

| Where | What | Question |
| --- | --- | --- |
| P0 | Ogden asking for names; others adding theirs; the lead toward Pepin; the coat | Q-01, Q-02 |
| S1 | Pepin on later visits; the retreat morning | Q-12 |
| S3 | Greeting in the dry alcove | Q-12 |
| S4 | Berta asking where the cradle is | Q-12 |
| S5 | Berta's "two days" after a night below | Q-06 |
| T1 | Ansel's answer; Garda's book | Q-08, Q-13 |
| All | Inspect captions not taken from the script's stage directions | Q-12 |
| Evenings | Ogden's room on an evening without supper | Q-12 |
