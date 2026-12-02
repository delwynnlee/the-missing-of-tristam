# The Missing of Tristram
## 07 · Art production

The art direction gives the game its visual subject: "Paint the height of the town by what people can reach" [AD: intro]. This document turns that direction, its six frames and its swatches into checklists, asset lists and a production order. Nothing here overrides [art-direction.md](../game-docs/art-direction.md); where the two differ, it wins (D-07).

Pre-production (paintovers on greybox captures) runs from M1 to M5. Production runs in M6, after the reader gate locks the geography and play size (D-05, D-06).

---

### The visual subject: reach
Marks of wear sit where bodies touch. A standing elbow keeps the slate shiny. Shoulders rub Ogden's limewash gray. Hands that brace to turn through the screen leave a black rub. Berta, seated, wipes her name lower than Ansel does, and both marks must survive the camera pulling back [AD: intro] [AD: road table].

**Production rule.** Every wear mark is placed at a contact point of an animation. The squeeze animation puts the carrier's hand on the stone at a height; the black rub is painted there. If an animation changes, its marks move with it. *(default)*

| Mark | Whose reach | Where | Source |
| --- | --- | --- | --- |
| Shine on the slate | A standing person's elbow | `ogdens` | [AD: road table] |
| Gray rub on the limewash | Shoulders | `ogdens` | [AD: road table] |
| Black rub at the gap | A bracing hand | `public_stair`, `chapel_landing` | [AD: road table] |
| Iron sill worn silver | Hands and loads | `chapel_landing` | [AD: road table] |
| Greasy crescent | The rim of a jar | `oil_cellar` | [AD: road table] |
| Two wipe marks on the slate | Ansel standing, Berta seated | `ogdens`, after S5 | [AD: intro] [FR§5] |

### Canvas 2D art target

Use the TypeScript and Canvas 2D treatment of the chapel comparison as the production target. At normal play distance, build stone, cloth and wood from readable clusters of pixels. Paint a room’s floor, walls, props and light separately so the bandage can stir or the lift can rise while the rest of the frame holds still. Start M0 with the five greybox swatches. The first room tests depth and silhouette before production painting begins after the reader gate.

### Projection, scale and files
- 2:1 dimetric, fixed camera, no rotation. Floor tiles 64×32 at 1×; art authored at 2× (128×64) so held beats can push in (D-06).
- A standing adult is about 88 px tall at 1× *(default; M1 proposes, M5 locks)*.
- PNG with alpha. Spaces are delivered as layers (floor, back walls, front pieces, light). Characters as sprite sheets per animation and facing, anchored at the feet.
- Light is its own layer so state variants can swap shadows without repainting rooms.

```text
public/assets/art/
  spaces/<space>/<layer>__<state>@2x.png      layer: floor | back | front | light
  props/<prop>__<state>@2x.png
  chars/<who>/<animation>_<facing>@2x.png     facing: n ne e se s sw w nw
  fx/<effect>@2x.png
art-src/                                      layered sources; Git LFS if kept in the repo
```

---

### Palette and value
Start from the five swatches [AD: road table], each with two steps lighter and two darker. Hue is never the only carrier of a clue.

| Swatch | Value | Holds |
| --- | --- | --- |
| Hearth umber `#654532` | Mid-dark | Tavern wood, furniture, the cradle |
| Cold limestone `#85817B` | Mid | Cathedral stone, the screen |
| Soot `#292729` | Darkest | Voids, the stair turns, the charcoal smear |
| Old linen `#BCB09A` | Light | Linen, bandages, chalk. The letter is one step lighter [AD: road table]. |
| Jar clay `#9B6350` | Mid | The jar, the shard, the clay streak, clay on cuffs |

**The lightest patch belongs to a clue.** In each composition the lightest area is something the carrier can physically inspect [AD: road table]. Light sources are painted below that value or are themselves the clue. The value audit checks it ([09](09-verification-and-playtest.md#visual-audits)).

| Frame | Designated lightest patch | Alternative if the editor prefers |
| --- | --- | --- |
| F1 | The letter | — |
| F2 | The strip of stole on the stone | — |
| F3 | The linen on the chapel latch | The sill's worn iron |
| F4 | The strip of stole under Berta's hand | Her splint |
| F5 | The taut chain's bright edge | The chip on the boards |
| F6 | The chalk on the mug | The wipe marks on the slate |

**Grayscale at play size.** The screen, the two doorways, the splint and the lift loop must read in grayscale at play size [AD: road table]. The build adds the bandage on the latch, the chip, Ansel's knuckles, the strip of stole and both wipe marks to the same test.

---

### The six frames
Drawn first, from greybox captures (M1), as paintovers. They become the acceptance tests for the production art (M6). Each box must be ticked by the editor against the art direction. Camera presets in the debug overlay stage each frame exactly (`__tmot.stage('F1')`).

#### F1 · The second cup — `pepins`, S1
- [ ] Pepin forward right.
- [ ] The empty stool and the letter sit in the open triangle between his elbow and the far cup.
- [ ] The warm cup sits too far from Pepin for him to have poured it for himself.
- [ ] Cool door light reaches the empty stool.
- [ ] The letter reads at a distance by its squared corners and its value, one step above the linen.
- [ ] The sickbed is off left, where the answer will come from.
- [ ] Hold after he drinks.
- [ ] Sound: one cup touching wood; Pepin's call answered from the bed; the reversed rhythm established in safety.

#### F2 · The squeeze — `public_stair`, S2
- [ ] The carrier seen side-on at the break in the screen.
- [ ] The skeleton's broad shoulder caught in the diagonal of the stone.
- [ ] The public stair receding behind them.
- [ ] The trefoil still recognizable as church carving; bone-colored limestone over a charcoal base; the black rub at hand height.
- [ ] A strip of processional stole left on the stone, given a beat of silence.
- [ ] Sound: cloth scraping through; bone ringing against stone; then nothing.

#### F3 · The two replies — `chapel_landing`, S3
- [ ] The chapel door on screen left, the stair mouth on the right, both in view from the calling position.
- [ ] The lint at the latch twitches first; the stair dust falls second.
- [ ] The line of lamplight along the floor, framed between the carrier's shoulders.
- [ ] Sound: the second reply has the same pitches and comes half a breath later. Captions: "Whistle through chapel door", then "Same whistle, from stair".

#### F4 · Six jars — `chapel_landing`, S3
- [ ] The same camera axes as F2, from the chapel side.
- [ ] Berta spans the opening with one hand and sets her straight leg alongside it.
- [ ] Her splint crosses the line of light sideways. The line is exactly as wide as in F3.
- [ ] She points out of frame toward the sill, and the player can turn.
- [ ] Sound: the heel of her good boot drags; the candlestick foot touches the screen with a small household clink; her line about the jars gets the room a musical sting would take.

#### F5 · The ride — lift sill and shaft, S4
- [ ] At the landing the platform is flush with the stone.
- [ ] Berta sits and turns herself onto it; Ansel holds the rail steady.
- [ ] All three silhouettes fit with daylight between their heads.
- [ ] The riders pass through the same narrow band of light that picked out the empty platform from below.
- [ ] Portal version: faces lit from the floor; the same offered hands.
- [ ] Sound: the chain overhead, the guide knocking below, Berta counting the floors in her breath. Portal version: a cut from the last chapel echo to ordinary wind in town.

#### F6 · Chalk on the mug — `ogdens`, S5
- [ ] Chair, mug and slate overlap in that order.
- [ ] Berta's hand leaves the board, crosses her dark apron and settles on the mug.
- [ ] The clock in frame beyond her shoulder.
- [ ] The chair's long shadow broken into chair legs, apron and splint.
- [ ] Both wipe marks on the slate legible with the camera at play distance.
- [ ] Hold the wide view long enough to see Pepin fetch a cup.
- [ ] Sound: the clock drops a beat, and Berta hears it while Ogden is still talking. On the next visit, an even tick from outside the door.

---

### Spaces and their states
Every state a player can return to needs its own art. States come from the ledger ([03](03-world-state-ledger.md)).

| Space | Shell | Props and states |
| --- | --- | --- |
| `ogdens` | Soot-brown wood, pewter, limewash rubbed gray at shoulder height | Slate: names, standing wipe, seated wipe. Chair by the fire with two shadow layers. Clock. Mugs on hooks; Berta's mug plain and thumbprinted. Broth bowls, teapot, third cup, screwdriver. Garda's supper book (T1). Hearth light layer. |
| `pepins` | Undyed linen, knife-scored pine, blue-gray tin | Two cups. Letter with wet ring: on the table, gone. Drawer open and shut. Shelf: rolled scroll, or pale strip in the dust. Empty stool. Sickbed, blanket down and over her head. Washing for the retreat morning. Cool door light. |
| `town_square`, `churchyard` | Exterior | Street door from outside: barred, open. |
| `receiving_bay` | Load-polished timber | Street door and bar: barred, drawn. Daylight layer. Shaft top with chain taut and idle. |
| `public_stair` | Bone limestone over charcoal | The broken trefoil, the charcoal smear under its lip, the black rub, rubble. Stole strip absent and present. |
| `chapel_landing` | Same stone, worn iron | Far face of the screen with and without the strip. Chapel door closed and open. Sill and catch. Chain taut and idle. Stair mouth. Lamp and the floor line of light. |
| `chapel` | Stone, linen | Berta's place. Basin. Candlestick splint. Inner latch wound with bandage; clean marker strip variant. |
| `dry_alcove` | Damp stone | Basin under a fresh drip. Ansel's folded shirt. |
| `maintenance_stair` | Narrow, dark | Grit on the steps; the turns; the recess. Glimpse silhouette. |
| `oil_cellar` | Red-brown terracotta, greasy stone | Cradle with and without the chip. Runner. Jar tipped and rocking, then set aside. Curved shard. Clay streak. Greasy crescent. Reflected light band. |
| `lift_shaft` | Cutaway | Cradle in motion; the band of light at the chapel stop. |
| `gate_memory` | Tight framing | The bars falling; the cart breaking; Marta's hand; the palm print on a dusty shoulder. The iron gate's battered wheel guard from the old delivery yard [AD: road table]. |

### Characters and performance
Animations follow the art direction's costume and performance notes [AD: Costume and performance]. "Facings" is eight unless stated.

| Figure | Look | Animations | Performance beat to keep |
| --- | --- | --- | --- |
| The carrier (3 presets) | Coal worked deeper into one shoulder; clay on the cuffs as an overlay | Walk, idle, use, strike, squeeze (side-on), knock, tap, toss, call, lay a palm on the sill, haul the chain, catch Ansel, hold a hand at the portal | Before speaking about money, the thumb feels for the wheel pin. Head and voice stay open to the player (D-10). |
| Pepin | Undyed linen | Pour, dab with cuff, open the drawer, call, turn delighted, hold out the letter by the dry corner, put it away, tuck it in his apron, roll the scroll, wash bandages, fetch a cup, reach the teapot first | Straightens a towel's corners even alone. |
| Ansel | Pepin's apprentice | Walk supporting Berta, tuck linen, sit on the floor, count down a margin, lean over the sill, knuckles whitening on the chain, reach toward the stair, be hauled back, call through his teeth, wipe the slate standing, push up a loose sleeve, fold a letter into his coat | Folds a towel halfway while waiting for permission, then finishes on his own. Disagreements with Pepin play with both looking at the linen. |
| Berta | Oil-polished heel of the working hand; candlestick splint | Lie, sit, hop with support (slow), reach through the screen, try the turn, point, flick the catch, take up slack, sit onto the cradle and swing the splint aboard, hand through the portal, wipe the slate seated, press a thumb on the mug, haul Ansel back by his apron | Plants the heel of her hand flat before shifting her weight. Listens to the building while others speak. |
| Ogden | Innkeeper | Chop a loaf, turn the slate, draw a mug from its hook while talking, set down a screwdriver | Speaks to three tables while drawing a clean mug. Can't find a place for his hands when Garda opens the supper book. |
| Garda | Background in the slice | Turn the slate, open the supper book | — |
| The woman in the sickbed | Under a blanket | Answer the call, pull the blanket over her head | — |
| Villagers (3) | Generic | Sit, eat, talk | — |
| Skeleton | Processional stole | Walk, attack, push into the gap with a shoulder caught, pull free, collapse | — |
| The listener | Never shown in full | One glimpse: a low shape drawing back from the lip of a step | Its behavior is in the sound [AD: Sound below the floor]. |
| Marta (P0) | Her hand only | The push | Her full performance belongs to the last movement. |

---

### Production order
1. **Greybox (M1).** Palette-coded blocks ([04](04-route-and-spaces.md#greybox-coding-m1)). Frame captures saved to `review/frames/greybox/`.
2. **Paintovers (M1–M5).** Paint over the F1–F6 captures to find the style. These are studies, not assets, so a door moved at M5 costs a repaint, not a rebuild.
3. **Style lock (end of M5).** The editor approves the paintovers against [AD]. Scale and light are fixed.
4. **Production (M6).** Spaces in route order (Pepin's, the screen, the landing, the chapel, the stair, the cellar, the bay, Ogden's), each with all its states. Then characters.
5. **Integration.** Content refers to art by ID. Missing art falls back to greybox with a visible TEMP mark that the content lint counts.
6. **Audits.** Grayscale, value, muted parity, marks at play size, and orientation across visits ([09](09-verification-and-playtest.md#visual-audits)).

### Asset hygiene
All art is original (D-09). Reference boards can include photographs of real stonework, lifts and tavern interiors, and mood references from anywhere. No sprite, tile, interface element or character design is taken or traced from *Diablo I*, and generated images are not prompted to imitate its art.
