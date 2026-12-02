# The Missing of Tristram
## 03 · World-state ledger

The continuity review lists what can change in the first rescue and what the next scene inherits [CR: ledger]. This document turns that list into the game's saved state. The rule is simple: **if a player could notice it on a later visit, it is in this ledger**, with the event that sets it, the way the player notices it, and its source. Nothing else in the game stores lasting facts ([02](02-technical-architecture.md#principles)).

Governs M2 onward. Each entry gets a unit test for each transition (M2 exit). Values are listed initial first. "Tag" follows D-08.

---

### Time and the carrier

| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `time.day` | `1`, `2`, … | Sleeping after an evening in town | Which morning changes have happened | D-11 · default |
| `time.phase` | `evening`, `morning`, `descent` | Entering the cathedral starts a descent. Coming back to town after reaching the chapel landing, by any route, starts the evening; turning back on the public stair does not. Sleeping starts the morning | Light, who is where, autosave points | D-11 · default |
| `carrier.name` | text | Name entry in P0 | The save slot, and any line that uses it | [CH: carrier] · established |
| `carrier.preset` | `a`, `b`, `c` | P0 | The carrier's appearance | D-10 · default |
| `carrier.items` | `wheel_pin` at start; adds `whistle`, `letter`, `scroll`, `pebble` | S1, S3, S4, S5 and pickups | The pocket strip | [ST: intro] [FR§1] · proposed |
| `carrier.callKnown` | `none`, `pepin`, `ansel` | Pepin's lesson in S1, or Ansel teaching it in S3 | The call verb becomes available | [FR§1] [FR§3] [CR: Paper walkthroughs] · proposed |
| `carrier.clayOnCuffs` | `false`, `true` | Moving the jar in the cellar | Clay on the carrier's cuffs; Berta's remark | [FR§4] · proposed |
| `carrier.knows` | list | See below | Carrier lines that cite what they heard or saw | default |

`carrier.knows` holds things the carrier has perceived, so a line is offered only when the evidence was available [WS: The review rubric, Continuity and fairness].

| Fact | Gained when | Unlocks |
| --- | --- | --- |
| `heard_wood_below` | The carrier tips the sill catch while the cradle is in the cellar and hears the knock | "I heard wood underneath us." [FR§4] |
| `saw_jar_signs` | The carrier sees the curved shard and clay streak from the top step, or the jar itself | Nothing in the slice; kept for the reader questions in [09](09-verification-and-playtest.md#fresh-reader-protocol) |
| `heard_copy` | Any listener copy reaches the carrier | Nothing directly; recorded so reviews can check who had the evidence |
| `cradle_call_points` | Berta's salt map at supper | Map markers for calling the cradle from each floor [FR§5] |

---

### The town

| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `town.slate` | List of `{ name, wiped: none / standing / seated }`; roster per Q-01 | P0: the carrier writes Marta's name first. S5: Ansel wipes his standing; Berta wipes hers seated | Names on the slate; two wipe marks at two heights | [ST: M1] [FR§5] [AD: intro] · proposed, roster open (Q-01) |
| `town.clock` | `crooked`, `mended` | Evening rule after S5 | The crooked tick (tick, tick, pause, catch-up) or an even tick, audible from outside Ogden's door | [CH: Berta] [FR§5] [AD: Frame 6] · proposed |
| `town.clockPart` | `in_clock`, `berta_apron` | Same rule | Nothing yet; carried to Odo's wooden bird | [CR: Paper walkthroughs, Odo returns after Berta has eaten] · proposed |
| `town.mugPrint` | `false`, `true` | S5 | Berta's chalk thumbprint on her mug | [CH: Ogden] [FR§5] · proposed |
| `town.pepinWashing` | `false`, `true` | Morning rule when the pair spent the night below | Pepin washing yesterday's bandages | [FR§4] [CR: Paper walkthroughs] · proposed |

---

### Rescue one · The Good Bandages

#### The letter
| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `r1.letter.at` | `pepin_table`, `pepin`, `carrier`, `berta_pocket`, `ansel_coat` | S1: "Shall I take the letter?" → `carrier`; either other exit → `pepin`. If S1 never plays it stays on the table, and Pepin brings it to supper. S3: offered to Ansel → `berta_pocket`. S5: folded into Ansel's coat → `ansel_coat` | The pocket strip; the wet ring at Pepin's; Berta's dry pocket; Ansel's coat at supper | [FR§1] [FR§3] [FR§5] [CR: ledger] · proposed |
| `r1.letter.opened` | `false`, `true` | Ansel opening it, in the chapel or at supper | Whether Ansel knows the signing date | [CR: ledger] · proposed |
| `r1.letter.handedBy` | `none`, `carrier`, `pepin` | S3 offer → `carrier`. S5 handoff to Ansel → `carrier`; returned to Pepin, or kept by him from the start → `pepin` | Which supper conversation plays | [FR§5] [CR: Paper walkthroughs] · proposed; chapel case per Q-03 |

#### The scroll
| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `r1.scroll` | `shelf`, `carried`, `spent` | S1 at the door, or any later visit to Pepin while it's on the shelf → `carried`. Opening the portal → `spent` | A rolled scroll on Pepin's shelf, or a pale strip in the dust where it lay | [FR§1] [FR§4] [AD: road table] [CR: ledger] · proposed |
| `r1.scrollWrapped` | `false`, `true` | S5 when the scroll was saved and Marta was named | The scroll in waxed lining in the pocket strip | [FR§5] · proposed, carried to M9 |

#### The screen, the skeleton and the listener
| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `r1.stole` | `on_skeleton`, `torn` | The squeeze set piece | A strip of processional stole caught on the stone | [FR§2] [AD: Frame 2] · proposed; invariance per Q-04 |
| `r1.skeleton` | `roaming`, `collapsed` | Combat | Whether it waits on the public stair | [FR§2] · proposed |
| `r1.listener` | `present`, `driven_off` | Pursuit rules in [05](05-systems.md#the-listener) | Copies from the stair, or ordinary chain, dust and footsteps | [FR§3] [CR: ledger] · proposed |

The listener's position on the stair is runtime state. It goes back to the upper turn at the start of each descent (default).

#### The lift and the street door
| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `r1.chip` | `none`, `on_boards` | The first tip of the sill catch, by the carrier or by Berta | A pale chip on the cradle boards, riding wherever the cradle goes | [FR§2] [FR§4] · proposed |
| `r1.cradle` | `cellar`, `chapel`, `street` | Calling or riding the cradle | Where the cradle waits; the hand chain taut or hanging in a loop | [CR: ledger, Where the lift is] · proposed |
| `r1.runner` | `jammed`, `clear` | Moving the tipped jar in the cellar | A pull moves the boards an inch and the clay grinds, or the pull runs smooth | [FR§2] [FR§4] · proposed |
| `r1.jarMoved` | `no`, `early`, `during` | Moving the jar before the pair reaches the sill (`early`) or during the rescue (`during`) | Berta's "Someone's done a morning's work." on `early` | [FR§4] [CR: Critic's pass] · proposed |
| `r1.streetBar` | `barred`, `drawn` | The carrier drawing the bar from inside the receiving bay | Daylight across the bay and on Berta's sleeve; the churchyard entrance opens | [FR§4] [CR: Walk the oil route] · proposed |

#### The pair
| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `r1.pair` | `chapel`, `alcove`, `home` | Ends of descents and ways home (below) | Where Ansel and Berta are found | [FR§3] [FR§4] [CR: ledger] · proposed |
| `r1.pairMet` | `false`, `true` | Ansel opening the chapel door | Party members follow the carrier | [FR§3] · proposed |
| `r1.nightsBelow` | `0`, `1`, … | Each day that ends with the pair met but not home | Q-06 line variants; Pepin washing | [FR§4] · proposed |
| `r1.screenTried` | `false`, `true` | Berta's attempt at the screen | — | [FR§3] [AD: Frame 4] · proposed, Q-16 |
| `r1.martaNamed` | `false`, `true` | "I was keeping this for Marta." at the sill, offered only with the scroll carried | Berta calls the carrier back at supper | [FR§4] [FR§5] [CR: ledger, Who is home] · proposed |
| `r1.signal` | `none`, `hand`, `call` | The choice made below the sill after moving the jar | — | [FR§4] · proposed |
| `r1.cuffButton` | `sewn`, `lost` | The listener copying the carrier's call while Ansel reaches for it | Ansel's loose sleeve, pushed up before it dips in the tea | [FR§4] [FR§5] [CR: ledger] · proposed |
| `r1.wayHome` | `none`, `lift`, `portal` | S4 | Berta's arrival: a chair from Ogden's at the street door, or the portal into town | [FR§4] · proposed |

`r1.pair` moves like this:
- It starts at `chapel`.
- A day that ends with the pair met but not home moves them to `alcove` and adds one to `r1.nightsBelow` [FR§4, Go back for help].
- Riding the cradle up and leaving by the street door sets `home`. So does going through the portal, whether or not the carrier follows [FR§4, Use the portal].
- A day that ends before the pair is met leaves them in the `chapel`. *(default; the script only describes retreats after meeting them)*

#### Supper and after
| Entry | Values | Set by | The player notices | Source · tag |
| --- | --- | --- | --- | --- |
| `r1.supper` | `pending`, `done` | The end of S5 | Evening and morning rules fire | [FR§5] · proposed |
| `r1.callback` | `none`, `salt_map`, `waxed` | S5: Marta named and scroll spent → `salt_map`; Marta named and scroll carried → `waxed` | The salt sketch of the shaft, or the waxed bundle | [FR§5] [CR: Paper walkthroughs] · proposed |
| `r1.letterTalk` | `none`, `wash_day`, `spring`, `private` | S5 | Which conversation was heard; `private` if the carrier left early | [FR§5] · proposed |
| `r1.anselAnswer` | `pending`, Q-08 | T1 | — | open (Q-08) |

---

### Derived, not stored
These follow from ledger entries every frame and never need saving.

| What appears | Derived from |
| --- | --- |
| The chip's position | `r1.cradle`, when `r1.chip` is `on_boards` |
| Pepin's shelf: rolled scroll or pale strip | `r1.scroll` |
| Daylight in the receiving bay and across Berta's sleeve at the sill | `r1.streetBar` is `drawn` and the phase is daytime |
| A clean strip of linen tied on the chapel latch; the basin under a fresh drip; Ansel's folded shirt under Berta's head | `r1.pair` is `alcove` [FR§4] |
| Ansel's loose sleeve | `r1.cuffButton` is `lost`, and only until the end of S5 [CR: ledger] |
| The chair shadow broken into legs, apron and splint | Berta in the chair by the fire during S5 [AD: road table] |
| The clock heard from the square | `town.clock` |

---

### Invariants
Checked after every tick in development builds and asserted at the end of every walkthrough.

1. `r1.runner` is `jammed` ⇒ `r1.cradle` is `cellar`.
2. `letter` is in `carrier.items` ⇔ `r1.letter.at` is `carrier`.
3. `scroll` is in `carrier.items` ⇔ `r1.scroll` is `carried`.
4. `r1.martaNamed` ⇒ the scroll was carried when it was set (checked against `history`).
5. `r1.cuffButton` is `lost` ⇒ `r1.signal` is `call` and the listener was present at that moment.
6. `r1.pair` is `home` ⇒ `r1.wayHome` is not `none`.
7. `r1.callback` is not `none` ⇒ `r1.martaNamed`.
8. `town.clock` is `mended` ⇒ `r1.supper` is `done`.
9. `r1.screenTried` ⇒ `r1.stole` is `torn` (Q-04 default).

---

### Carried into later movements

| Entry | Where it matters next | Source |
| --- | --- | --- |
| `r1.scroll`, `r1.scrollWrapped` | A saved scroll opens the portal route for Marta | [ST: M3] |
| `carrier.knows: cradle_call_points` | Possible cart route for Marta (Q-09) | [FR§5] |
| `town.clockPart` | Odo mourns the crooked tick holding the part; the wooden bird by breakfast | [CH: Berta] [CR: Paper walkthroughs] |
| `r1.anselAnswer` | Ansel braces Marta at the gate | [ST: M3], Q-08 |
| `r1.streetBar`, `r1.cradle`, `r1.runner` | Later descents can start at the receiving door | [CR: Paper walkthroughs, Direct rescue] |
| `r1.cuffButton` | **Not carried.** The sleeve lasts only until supper ends | [CR: ledger] |
