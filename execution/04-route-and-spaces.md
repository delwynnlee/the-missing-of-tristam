# The Missing of Tristram
## 04 · Route and spaces

This is the oil route from the continuity review [CR: Walk the oil route], extended to the town and broken into spaces a level builder can lay out. Each space lists what it holds, what the art direction needs to see in it, and how sound leaves it. The connections table is what the route-walk and softlock tests check (M1, M4).

Sizes are greybox starting points (**default**). M1 adjusts them; M5 locks them.

---

### The map

```text
TOWN    Ogden's ── town square ── Pepin's
                        │
STREET             churchyard ── street door ────────────────── receiving bay ┐ street stop
                        │                                                     │
                  public stair                                                │ lift
                        │                                                     │ shaft
CHAPEL            choir screen ═ squeeze ═ chapel landing ── lift sill ───────┤ chapel stop
                                               │                 │            │
                                          chapel door    maintenance stair    │
                                               │        upper turn · recess   │
                              dry alcove ── chapel          lower turn        │
                                                                 │            │
CELLAR                                                      oil cellar ───────┘ cellar stop

═  the squeeze: one healthy person at a time
   right-hand line: the lift shaft, ridden on the cradle between three stops
```

The receiving bay can be reached two ways: by the cradle from below, or through the street door once someone has drawn the bar from inside [CR: Walk the oil route]. The maintenance stair runs only between the chapel landing and the cellar.

### Who can go where

| Mover | Who | Rules | Source · tag |
| --- | --- | --- | --- |
| `healthy` | The carrier, Ansel, townsfolk | Every connection. Through the squeeze one at a time, turning a shoulder; a sack fits. | [FR§2] · proposed |
| `splinted` | Berta | Walks short distances only beside a supporter, at about a third of walking pace. Can't use the squeeze or any stair. Rides the cradle seated. Goes through a portal with a hand in someone's. Crosses town in a chair carried from Ogden's. | [FR§3] [FR§4] · proposed; stairs and pace are defaults |
| `skeleton` | The skeleton in the processional stole | The public stair and the public side of the screen. Follows into the gap only as far as its shoulders fit. | [FR§2] · proposed |
| `listener` | The listener | The maintenance stair only: upper turn, lower turn, and a recess off the upper turn. Never steps into lit floor. | [AD: Sound below the floor] · proposed; recess is a default |

---

### Spaces

| Space | Level · size | What it holds | What the frame needs | Source |
| --- | --- | --- | --- | --- |
| `ogdens` | town · 12×10 | The broad slate, shiny at a standing person's elbow; the hearth; the chair by the fire; tables, stools, mugs on hooks; the clock; Garda's supper book | Hearth light on the undersides of seated faces. The empty chair casts the longest shadow across the table. The clock stays in frame beyond Berta's shoulder. Slate, mug and chair can overlap from the camera (F6). | [AD: road table] [AD: Frame 6] [CH: Ogden] |
| `pepins` | town · 8×7 | Knife-scored pine worktable; two cups; the empty stool; the letter with its wet ring; the drawer with the whistle and no bandage roll; the dusty shelf and scroll; the sickbed off left | Pepin forward right, the stool and letter in the triangle between his elbow and the far cup. Cool door light reaches the stool (F1). | [FR§1] [AD: Frame 1] |
| `town_square` | town · 16×12 | Doors to Ogden's and Pepin's; the road up to the churchyard | Berta's chair scrape must carry across it [ST: M1]; the clock is audible near Ogden's door [AD: Frame 6]. | [ST: M1] |
| `churchyard` | street · 12×10 | The public entrance; the outside of the street door | The street door reads as shut or open from here. | [CR: Walk the oil route] |
| `receiving_bay` | street · 6×6 | The street door and its bar; the top stop of the shaft and its hand chain | Daylight across the floor once the bar is drawn. Same orientation on every visit. | [FR§4] [AD: intro] |
| `public_stair` | chapel · 4×10 | The stair down from the churchyard; the public face of the choir screen | The stair recedes behind the carrier at the gap (F2). | [FR§2] [AD: Frame 2] |
| `chapel_landing` | chapel · 10×8 | The far face of the screen; the chapel door to the left; the lift sill to the right with its catch and hanging chain; the maintenance stair mouth beside the sill; a lamp beyond the gap | Chapel door screen-left and stair mouth screen-right in one view from the calling position (F3). A narrow line of lamplight along the floor, first framed between the carrier's shoulders, later crossed by Berta's splint at the same width. Enough light spilling from the chapel to pick out the tipped jar from the lower stair. | [FR§2] [AD: road table] [AD: Frames 3–5] |
| `chapel` | chapel · 8×8 | Berta's place; the basin of drinking water; the candlestick splint; linen; the inner latch wound with bandage | Same orientation on every visit. The bandage on the latch is visible when Ansel closes the door. | [FR§3] [AD: Sound below the floor] |
| `dry_alcove` | chapel · 4×4 | The pair's place after a night below: basin under a fresh drip, Ansel's folded shirt under Berta's head | A clean strip of linen on the chapel latch points here. | [FR§4] |
| `maintenance_stair` | chapel → cellar · 3×10 | Narrow steps with an upper turn and a lower turn; grit on the steps; the recess | From the top step: a curved shard and a streak of clay below. The listener glimpsed only as a low shape drawing back from the lip of a step. | [FR§2] [AD: Sound below the floor] |
| `oil_cellar` | cellar · 8×8 | The bottom stop of the shaft; the cradle; the tipped jar rocking in the runner; the greasy crescent of a jar rim | The narrow band of reflected light that picks out the empty platform from below. | [FR§4] [AD: road table] |
| `lift_shaft` | all three · cutaway | The cradle between stops, for the ride | The riders pass through the same band of light that picked out the empty platform (F5). | [AD: road table] [AD: Frame 5] |
| `gate_memory` | prologue only | The iron gate falling, the handcart, Marta's hand | Held scene with tight framing. Full gate geography is designed with the last movement ([10](10-campaign-expansion.md)). | [ST: M1] · default |

**Orientation.** The chapel, the receiving bay and the tavern must keep the same layout and camera on every visit, so familiarity can carry part of the story [AD: intro]. Frames F2 and F4 use the same camera axes from the two sides of the screen.

---

### Connections

| ID | Between | Kind | Who | Sound leaving through it | Condition | Source |
| --- | --- | --- | --- | --- | --- | --- |
| C01 | `town_square` ↔ `ogdens` | door | all | muffled · "from the tavern" | — | — |
| C02 | `town_square` ↔ `pepins` | door | all | muffled · "from Pepin's" | — | [FR§1] |
| C03 | `town_square` ↔ `churchyard` | walk | all | open · "from the churchyard" | — | — |
| C04 | `churchyard` ↔ `public_stair` | stair | healthy | open · "from the stair" | Entering starts a descent | [CR: Walk the oil route] |
| C05 | `churchyard` ↔ `receiving_bay` | door | healthy; splinted in a chair | muffled while shut · "from the street door" | `r1.streetBar` is `drawn` | [FR§4] [CR: Walk the oil route] |
| C06 | `public_stair` ↔ `chapel_landing` | squeeze | healthy, one at a time | open · "through the screen" | — | [FR§2] |
| C07 | `chapel_landing` ↔ `chapel` | door | healthy; splinted with support | muffled · "through chapel door" | Opened from inside by Ansel the first time | [FR§3] [AD: Frame 3] |
| C08 | `chapel` ↔ `dry_alcove` | walk | all | open · "from the alcove" | — | [FR§4] |
| C09 | `chapel_landing` ↔ `maintenance_stair` | stair | healthy; listener | open · "from stair" | — | [FR§2] [AD: Frame 3] |
| C10 | `maintenance_stair` ↔ `oil_cellar` | stair | healthy | open · "from below" | — | [FR§4] |
| C11 | Shaft: `oil_cellar` ↔ `chapel_landing` ↔ `receiving_bay` | lift | healthy; splinted seated; up to three riders | carries chain, knocks and the chip · "below", "overhead" | Cradle at the boarding stop; runner clear to move | [FR§4] [CR: Walk the oil route] |
| C12 | Any cathedral tile → `town_square` | portal | whoever is within reach | — | Scroll carried and opened; one use, toward town only | [FR§1] [FR§4], X-05 |

Caption source phrases come from the label of the last connection a sound crossed before reaching the carrier, or from the shaft's vertical direction ([05](05-systems.md#sound)).

---

### Things to act on

| ID | Space | Verbs | Effect | Visible states |
| --- | --- | --- | --- | --- |
| `slate` | `ogdens` | inspect; write and wipe in scenes | `town.slate` | Names; standing and seated wipe marks |
| `chair_fire` | `ogdens` | sit (P0) | — | Long shadow empty; broken shadow with Berta |
| `clock` | `ogdens` | inspect | — | Crooked or even tick |
| `mug_berta` | `ogdens` | — | — | Chalk thumbprint after S5 |
| `letter` | `pepins` | inspect | — | Wet ring on the address; on the table, then gone |
| `shelf` | `pepins` | take (when offered, or on a later visit) | `r1.scroll` → `carried` | Rolled scroll, or a pale strip in the dust |
| `sickbed` | `pepins` | — | Answers the house call | Blanket pulled over her head |
| `street_bar` | `receiving_bay` | use, from inside only | `r1.streetBar` → `drawn` | Barred or drawn; daylight |
| `chain_*` | each shaft stop | pull | Calls or sends the cradle; grinds an inch if jammed | Taut bright edge, or idle loop hanging in a belly |
| `screen_gap` | both sides of C06 | inspect | Shows the charcoal smear under the trefoil's lip and the hand-high black rub | Stole strip after the skeleton tears free |
| `rubble` | `public_stair` | take | Up to three pebbles | — |
| `chapel_door` | `chapel_landing` | knock, talk | Berta answers; Ansel opens | Linen on the latch stirs at a reply |
| `sill` | `chapel_landing` | tap, inspect, lay a hand | Metal tap; the hand signal in S4 | Iron worn silver |
| `sill_catch` | `chapel_landing` | use | First tip drops the chip; later tips only clack | — |
| `stair_top` | `chapel_landing` | inspect, toss | View of the shard and clay; toss a pebble down the steps | — |
| `basin` | `chapel` | inspect | — | Under a fresh drip when the pair is in the alcove |
| `splint` | `chapel` | inspect | — | Two candlesticks, "Plate." |
| `latch` | `chapel` | inspect | — | Bandage wound where iron meets iron; a clean strip when the pair has moved |
| `jar` | `oil_cellar` | use | `r1.runner` → `clear`; clay on the carrier's cuffs; a clink | Rocking in the runner, then set aside |
| `cradle` | each stop | board | Rides C11 | Chip on its boards |

---

### Greybox coding (M1)
Greybox uses the five swatches from the art direction so value relationships are tested from the first day [AD: road table].

| Swatch | Greybox use |
| --- | --- |
| Hearth umber `#654532` | Town wood, furniture, the cradle |
| Cold limestone `#85817B` | Cathedral floors and the screen |
| Soot `#292729` | Unlit space, the stair turns, the charcoal smear |
| Old linen `#BCB09A` | Linen, bandages, the slate's chalk |
| Jar clay `#9B6350` | The jar, the shard, the clay streak |

Paper is one value lighter than linen [AD: road table]. In each composition, the lightest patch belongs to a clue the carrier can physically inspect; the value audit checks this from M1 ([09](09-verification-and-playtest.md#visual-audits)).
