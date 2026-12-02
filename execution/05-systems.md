# The Missing of Tristram
## 05 · Systems

How each part of the slice behaves. Where the design packet states a behavior, this document repeats it with the source. Where the build had to fill a gap, the rule is tagged **default** and the number sits in the [tunables table](#tunables) so it can change in one place.

Governs M3 and M4. Tests for each rule are listed in [09](09-verification-and-playtest.md).

---

### Movement
- Click a tile to walk there. Paths are found per mover class ([04](04-route-and-spaces.md#who-can-go-where)). Eight facings. No running. *(default, after Diablo I)*
- In walk-and-talk scenes the carrier keeps facing and movement between lines [AD: intro].
- Companions stop where their class can't pass and wait there, facing the carrier.

### Interaction and inspection
- Hovering highlights an interactable with an outline and a value lift that read in grayscale ([02](02-technical-architecture.md#rendering)).
- Left click walks to it and uses its default verb. Right click lists its verbs.
- Inspecting gives a one-line caption of physical evidence and no interpretation: "A wet ring on the address", not "He has been putting this off". Where the script's stage directions describe the object, the caption uses that detail [FR, stage directions]. New inspect lines are TEMP until a writer approves them (Q-12).

---

### Sound
Every sound is a simulation event (D-04).

| Kind | Examples | Copied by the listener |
| --- | --- | --- |
| `distinct` | Calls and answers, taps, knocks, the jar's clink, a pebble's strike, the chip on the boards, the sill catch's clack | Yes |
| `continuous` | Chain running, clay grinding, footsteps, breath, Berta counting floors | No |
| `speech` | Every spoken line | No |
| `ambient`, `music` | Town strings, wind, the clock | No |

**Propagation.** A sound spreads from its origin through the connection graph. Each tile and each connection spends part of its loudness; a muffled connection also dulls it. Anyone it reaches with loudness left can hear it.

**Where it seems to come from.** The simulation names the source as the carrier would place it: the label of the last connection the sound crossed before reaching the carrier's space ("through chapel door", "from stair"), or "below" and "overhead" for sounds that travel up or down the shaft. A sound in the carrier's own space has no source phrase.

**Captions.** A sound caption is the cue's noun followed by the source phrase: "Whistle through chapel door". When a distinct sound repeats the pattern of one the carrier heard within the last five seconds, the caption takes the form "Same *noun*, *source*": "Same whistle, from stair". Together these reproduce the art direction's pair exactly [AD: Frame 3]. Captions name the source whichever tile the carrier hears from [AD: Frame 3].

**Visual twins.** Every sound a choice depends on emits a visual event at the same tick, so the clue survives with the sound off [AD: Sound below the floor]. The pairs are listed in [08](08-audio-production.md#muted-parity).

### The house call
Pepin's call is two short notes and a long one. The answer is long, short, short [FR§1]. Ansel's long note has a small break in it, and the copy reproduces it [FR§3].

- The carrier's call verb plays the call. It becomes available once Pepin teaches it, or once Ansel does if the carrier skipped Pepin [FR§3] [CR: Paper walkthroughs].
- Note lengths and pitches are tunables. Pitches are chosen during the M1 spike and locked at M5.

### Who answers
| Hearer | Hears | Does | Source |
| --- | --- | --- | --- |
| The woman in Pepin's sickbed | The call, in Pepin's house | Answers Pepin's call in S1, then pulls the blanket over her head. On later visits she answers once, then stays under it. | [FR§1] · later visits default |
| Ansel | The call | Answers within the reply delay, unless a set piece is running | [FR§3] |
| Berta | A knock on the chapel door | "Mind the basin. I've only got the one." | [FR§3] |
| Ansel at the sill, during the jar set piece | The carrier's signal | Waits for a hand on the sill, or reaches toward the first call he hears from the stair | [FR§4] |

The reply delay must stay shorter than the listener's delay. Otherwise the listener copies the carrier's call before Ansel answers, and the two replies of F3 fall apart. A unit test pins the ordering.

---

### The listener
Its reliable behavior is acoustic: a distinct short sound reaches it, a shallow intake of breath follows, and the sound comes back once [AD: Sound below the floor]. The rules below make that testable. Thresholds are defaults (Q-10).

| # | Rule | Source · tag |
| --- | --- | --- |
| L1 | At the start of each descent it waits at the upper turn of the maintenance stair, just out of sight of the landing. | [AD: Sound below the floor] · proposed; reset is a default |
| L2 | It hears any distinct sound whose propagation reaches it. | [CR: ledger] · proposed |
| L3 | When a distinct sound ends, it waits. If a newer distinct sound starts during the wait, it waits for that one instead. Half a breath after the most recent one ends, it copies it once: same pattern, same pitches, same small break, from its own position. | [FR§3] [AD: Frame 3] [CR: ledger] · proposed |
| L4 | An audible intake of breath begins halfway through the wait, and grit falls from its position as the copy starts. | [FR§3] [AD: Sound below the floor] · proposed |
| L5 | It never copies its own copies, speech, or continuous sounds. | [AD: Sound below the floor] ("Dialogue stays intelligible over it") · default |
| L6 | A pebble that lands below it draws it down to the lower turn. Later copies, and their grit, come from farther away. | [FR§3] · proposed |
| L7 | If the carrier comes within two tiles, it draws back into the recess. That is the only glimpse: a low shape withdrawing from the lip of a step. It returns to its turn once the carrier has been off the stair for ten seconds. Copies from the recess are muffled. | [AD: Sound below the floor] · default |
| L8 | Deliberate pursuit drives it off for the rest of the rescue: following it into the recess, striking at it, or throwing a pebble into the recess. Walking past it does not. After that the stair carries only chain, dust and footsteps. | [FR§3] [CR: ledger] · proposed; thresholds default |
| L9 | It never stands on a lit tile and is never shown in full. | [AD: Sound below the floor] · proposed |
| L10 | Its only touch in the slice is the grab in the jar set piece: when Ansel reaches toward its copy of a call, it draws his cuff tight. | [FR§4] · proposed |

---

### The sill catch and the chip
- The first tip drops a pebble down the shaft. With the cradle in the cellar: a hollow knock, then far below a pale chip bounces once on the boards and lies still [FR§2]. This sets `r1.chip`, and `carrier.knows: heard_wood_below` if the carrier did it.
- If the cradle waits at the chapel stop, the pebble lands on its boards at once. If the cradle is at the street stop, the pebble clicks on the cellar's stone, and no chip rides the boards. *(default)*
- Later tips make only a metal clack, which the listener copies.
- If the carrier never tipped it, Berta flicks it during S4 and the chip falls then [FR§4].
- Once on the boards, the chip rides with the cradle [FR§2].

### The lift
| Rule | Source · tag |
| --- | --- |
| The cradle starts in the cellar. It has three stops: cellar, chapel sill, receiving bay. | [CR: ledger, Where the lift is] · proposed |
| A person beside or aboard the cradle can work its hand chain: from a stop, to call the cradle there; aboard, to move it. | [CR: Walk the oil route] · proposed |
| While the runner is jammed, a pull moves the boards an inch and the clay grinds. The cradle doesn't leave the cellar. | [FR§4] · proposed |
| Shifting the tipped jar in the cellar clears the runner. The boards settle; the jar clinks; clay marks the carrier's cuffs. | [FR§4] · proposed |
| Up to three riders. Berta rides seated. The carrier hauls the loop from inside. | [FR§4] [AD: Frame 5] · proposed |
| The carrier can call, ride, clear and open the whole route alone before meeting Berta. | [CR: ledger] · proposed |
| A taut chain reads as a straight bright edge; an idle chain hangs in a belly. | [AD: road table] · proposed |

### The street door
The bar is on the inside of the receiving bay. Drawing it opens the street door onto the churchyard both ways, for good [FR§4] [CR: Walk the oil route]. From outside a barred door doesn't open. The next descent can start here [CR: Paper walkthroughs].

### The portal
| Rule | Source · tag |
| --- | --- |
| The scroll can be opened anywhere in the cathedral, from the pocket strip. | [FR§4] · proposed; before finding the pair, Q-07 |
| It opens at the carrier's feet, lit from the floor. | [AD: Frame 5] · proposed |
| Companions within reach go through: Ansel first, turning to receive Berta. Berta puts a hand through to feel for his sleeve while her other hand stays in the carrier's. The beat holds until the player lets go. | [FR§4] · proposed |
| The carrier may follow, or stay below. The portal closes when the carrier steps in or walks away. | [FR§4] · proposed; distance default |
| The sound cuts from the last chapel echo to ordinary wind in town. | [AD: Frame 5] · proposed |
| The scroll is spent. The lift, the jar and the street door stay exactly as they were. | [FR§4] [CR: ledger] · proposed |

### The party
- Ansel and Berta join once Ansel has let the carrier in and the meeting beats have played [FR§3].
- Ansel supports Berta. They move together at her pace, follow the carrier, and wait wherever she can't pass.
- When the carrier goes down the maintenance stair during the jar set piece, Ansel stays with Berta [FR§4].
- If the carrier leaves the cathedral without them, they stay. Next visit they are in the dry alcove, reached by the clean strip on the latch [FR§4].
- Berta listens to the building while others talk, and answers as if both were entitled to her attention [AD: Costume and performance]. In practice: her head turns toward distinct sounds during conversations.

### The skeleton
- It waits on the public stair. Within six tiles it follows the carrier. *(default)*
- At the gap it pushes in only as far as its shoulders fit [FR§2]. The squeeze is always an escape.
- Its stole catches on the stone and tears when it pulls free [FR§2]. If the carrier collapses it before it reaches the gap, it falls against the screen and the stole snags there anyway, so the strip is always waiting for Berta's hand (Q-04).
- The carrier can turn and fight or keep moving [FR§2]. Combat is one improvised strike verb with a short recovery. Three strikes collapse it. Four of its blows beat the carrier, who comes to in the churchyard as the day ends (Q-05).

### Time and town changes
| Rule | When | Effect | Source |
| --- | --- | --- | --- |
| Supper | The evening the pair first comes home | Play S5 | [FR§5] |
| An evening without supper | Any other evening | Ogden's common room with TEMP talk, then sleep | Q-12 |
| The clock | The evening after S5 | `town.clock` → `mended`; `town.clockPart` → `berta_apron`; `town.mugPrint` | [CH: Berta] [CR: ledger, Who is home] |
| Pepin's washing | A morning after a night with the pair below | `town.pepinWashing` | [FR§4] |
| The even tick | Every visit once the clock is mended | Heard from the square outside Ogden's door | [AD: Frame 6] |
| The morning after | The morning after S5 | Play T1 | Q-08, Q-13 |

---

### Set pieces
Coded sequences, used only where systemic rules can't stage the beat. Each may write only the ledger entries listed, may not suppress captions, and returns movement to the player when it ends.

| ID | Trigger | Stages | Writes | Frame |
| --- | --- | --- | --- | --- |
| `seq.gateDrop` | Start of P0 | The gate falling, Marta's palm on the carrier's shoulder, the cart breaking, the cut on the blow to Ogden's loaf | — | — |
| `seq.squeeze` | The carrier's first pass through the gap | The skeleton following into the stone; the stole tearing; a beat of silence | `r1.stole` | F2 |
| `seq.screenTry` | The party's first arrival on the chapel landing (Q-16) | Berta touches the strip, tries the turn, the candlestick catches, Ansel waits; "six jars"; she points toward the sill | `r1.screenTried` | F4 |
| `seq.jar` | Calling the cradle while the runner is jammed, with the party at the sill | The grinding pull; the carrier goes down, Ansel leans over; the jar; the signal choice; the grab if it applies. A listener that is still present is back at the upper turn when the choice is offered. | `r1.runner`, `r1.jarMoved`, `r1.signal`, `r1.cuffButton`, `carrier.clayOnCuffs` | — |
| `seq.ride` | Boarding the cradle with Berta | Ansel steadies the rail, Berta swings her splint aboard, the three ride up through the band of light; the carrier draws the street bar if it's still down | `r1.cradle`, `r1.streetBar`, `r1.pair`, `r1.wayHome` | F5 |
| `seq.portal` | Opening the scroll with companions in reach | Ansel through, Berta's two hands, the player letting go | `r1.scroll`, `r1.pair`, `r1.wayHome` | F5 variant |
| `seq.letter` | The supper handoff | Whoever hands the letter across gets the camera | `r1.letter.at`, `r1.letter.handedBy`, `r1.letterTalk` | — |

---

### Tunables
Every number in one place. All are defaults.

| Name | Default | Note |
| --- | --- | --- |
| Carrier walking speed | 3 tiles/s | |
| Berta's pace with support | 1 tile/s | |
| Short note | 140 ms | |
| Long note | 520 ms | |
| Gap between notes | 110 ms | |
| Ansel's break in the long note | 35 ms, at 55% of the note | |
| Ansel's reply delay | 350 ms after the call ends | Must stay below the listener's delay |
| Listener's delay (half a breath) | 500 ms | Intake starts at 250 ms. M3 test tolerance ± 100 ms |
| Listener withdraw distance | 2 tiles | |
| Listener return time | 10 s off the stair | |
| "Same" caption window | 5 s | |
| Portal reach | 3 tiles | |
| Portal closes when the carrier is | more than 4 tiles away | |
| Cradle travel per stop | 2 s | |
| Jammed pull | 1 notch, about an inch | |
| Skeleton follow radius | 6 tiles | |
| Strikes to collapse the skeleton | 3 | |
| Blows to beat the carrier | 4 | |
| Pebbles carried | 3 | Refill at the rubble by the screen |
