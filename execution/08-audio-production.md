# The Missing of Tristram
## 08 · Audio production

In the first rescue, sound is evidence. The player learns a rhythm in safety, hears it answered through a door, and hears it again half a breath later from somewhere it shouldn't be [AD: Frame 1] [AD: Frame 3]. This document lists every cue in the slice, what caption and visual twin each one needs, how the mix protects the quiet the art direction asks for, and what to record.

Placeholders are synthesized in M3 so the listening puzzle can be tested before anything is recorded. Recording and the final mix happen in M6.

---

### Principles from the art direction
- **Town** gets spare plucked strings as a color [AD: Sound below the floor].
- **The chapel landing** gets one breath, one returning note, and enough quiet for the player to place them [AD: Sound below the floor]. No music there.
- **The listener** is acoustic: a distinct short sound reaches it, a shallow intake follows, the sound comes back once. Dialogue stays intelligible over it [AD: Sound below the floor].
- **No stings.** Berta's line about the six jars gets the room a musical sting would occupy [AD: Frame 4].
- **The gate** (last movement): several people hauling at slightly different tempos; the very last sound is one late link settling, and Marta waits for it [AD: Sound below the floor]. Planned in [10](10-campaign-expansion.md).

### How a copy is made
The listener's copy replays the **same audio buffer** as the sound it heard, with the same pitch and timing, from its own position (rule L3 in [05](05-systems.md#the-listener)). There is no separate "copy" recording. That is what makes the copy perfect down to the small break in Ansel's long note, and what leaves position and the half-breath delay as the only tells [FR§3] [AD: Frame 3].

---

### Cue list
"Critical" means a choice depends on hearing it, so it must have a caption and a visual twin ([02](02-technical-architecture.md#content-lint)). Captions follow the rules in [05: Sound](05-systems.md#sound); the source phrase is added by the simulation.

#### Town and prologue
| Cue | Kind | When | Caption | Visual twin | Critical | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `snd.gate.blow` | distinct | P0, the bars strike the cart | [Iron gate falls] | Bars, broken cart | | [ST: M1] |
| `snd.loaf.chop` | distinct | P0, the cut on the blow | [Knife through a loaf] | Ogden's knife | | [ST: M1] |
| `snd.chalk` | distinct | Writing and wiping the slate | [Chalk] | The slate | | [ST: M1] [FR§5] |
| `snd.cup.wood` | distinct | F1, once | [Cup set down] | The cup | | [AD: Frame 1] |
| `snd.call.pepin` | distinct | S1 | [Whistle] `• • —` | Pepin whistling | yes | [FR§1] |
| `snd.answer.sickbed` | distinct | S1 | [Whistle from the bed] `— • •` | The blanket stirs; Pepin turns | yes | [FR§1] [AD: Frame 1] |
| `snd.clock.crooked` | ambient | Ogden's until mended: tick, tick, a pause, then catching up | [Clock skips a beat] | Berta's head turns in S5 | | [FR§5] [AD: Frame 6] |
| `snd.clock.even` | ambient | Ogden's, and the square by its door, once mended | [Clock ticking evenly, from the tavern] | — | | [AD: Frame 6] |
| `snd.chair.scrape` | distinct | Berta's chair, heard across the square | [Chair scraping, from the tavern] | — | | [ST: M1] |
| `amb.town`, `mus.town` | ambient, music | Town by day and evening | — | — | | [AD: Sound below the floor] |
| `amb.tavern` | ambient | Ogden's: hearth, murmur | — | — | | — |

#### Descent and the two replies
| Cue | Kind | When | Caption | Visual twin | Critical | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `snd.cloth.scrape` | continuous | The squeeze | [Cloth scraping on stone] | — | | [AD: Frame 2] |
| `snd.bone.stone` | distinct | The skeleton in the gap | [Bone rings on stone] | Its shoulder in the stone | | [AD: Frame 2] |
| `snd.stole.tear` | distinct | The stole pulls free | [Cloth tears] | The strip on the stone | | [FR§2] |
| `snd.strike`, `snd.bones.collapse` | distinct | Combat | [Blow], [Bones collapse] | — | | [FR§2] |
| `snd.catch.clack` | distinct | The sill catch | [Catch clacks] | The catch moves | | [FR§2] |
| `snd.knock.hollow` | distinct | The pebble lands on the cradle boards below | [Hollow knock, below] | The pale chip bounces once on the boards | yes | [FR§2] [AD: Sound below the floor] |
| `snd.click.stone` | distinct | The pebble lands on cellar stone, cradle elsewhere | [Click on stone, below] | — | yes | default |
| `snd.call.house` | distinct | The carrier's call | [Whistle] `• • —` | — | yes | [FR§3] |
| `snd.answer.ansel` | distinct | Ansel's answer, with the small break in the long note | [Whistle through chapel door] `— • •` | The linen on the latch stirs | yes | [FR§3] [AD: Frame 3] |
| `snd.breath.in` | continuous | The listener, before a copy | [Breath, from stair] | A trickle of grit | yes | [AD: Sound below the floor] |
| copy of any distinct cue | distinct | The listener | [Same whistle, from stair] and so on | Grit falls from the turn | yes | [FR§3] [AD: Frame 3] |
| `snd.tap.iron` | distinct | Tapping the sill | [Two taps] | The carrier's hand on the sill | yes | [FR§3] |
| `snd.knock.oak` | distinct | The chapel door | [Knock] | — | yes | [FR§3] |
| `snd.pebble.steps` | distinct | A tossed pebble lands on the steps | [Pebble, from stair] | — | yes | [FR§3] |
| `snd.grit` | continuous | The listener moving or copying | [Grit falling, from stair] | Grit | yes | [FR§3] |
| `amb.landing` | ambient | The chapel landing | — | — | | [AD: Sound below the floor] |

#### The way home
| Cue | Kind | When | Caption | Visual twin | Critical | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `snd.chain.run` | continuous | Pulling the chain | [Chain] | The chain goes taut | | [FR§4] |
| `snd.clay.grind` | continuous | A pull on the jammed runner | [Clay grinding, below] | The boards move an inch; crumbs fall | yes | [FR§4] |
| `snd.jar.clink` | distinct | Shifting the jar | [Jar clinks] | The jar moves | yes | [FR§4] |
| `snd.boards.settle` | distinct | The runner clears | [Boards settle] | The boards drop | | [FR§4] |
| `snd.cuff.tear` | distinct | The grab | [Cloth tears, from stair] | Ansel hauled back; the button gone | | [FR§4] |
| `snd.guide.knock` | distinct | The ride | [Knocking below] | — | | [AD: Frame 5] |
| `snd.berta.count` | continuous | The ride | [Berta counting under her breath] | Her lips moving | | [AD: Frame 5] |
| `snd.heel.drag` | continuous | Berta's good boot, F4 | — | — | | [AD: Frame 4] |
| `snd.candlestick.clink` | distinct | The splint touches the screen, F4 | [Small clink] | — | | [AD: Frame 4] |
| `snd.bar.draw` | distinct | The street bar | [Bar drawn] | Daylight | | [FR§4] |
| `snd.portal.open`, `amb.wind.town` | distinct, ambient | The portal | [Portal opens], then [Wind] | Light from the floor | | [AD: Frame 5] |

---

### Muted parity
With the sound off, a player must still be able to place every critical cue [AD: Sound below the floor]. The simulation emits each visual twin on the same tick as its sound (D-04). The audit in [09](09-verification-and-playtest.md#visual-audits) checks every row.

| Information | What carries it without sound |
| --- | --- |
| The answer's reversed rhythm | Caption glyph `— • •` against the call's `• • —`; the blanket stirring in Pepin's house |
| Which reply came from a person | The linen on the latch stirs first; grit falls at the stair second; the captions name each source |
| The listener's breath | A trickle of grit just before the copy |
| The listener drawn deeper | The grit falls farther down the steps |
| The cradle below the sill | The pale chip bouncing once on the boards |
| A jammed runner | The boards moving an inch; clay crumbs |
| Ansel waiting at the sill | His white knuckles on the chain, and the place on the sill where a hand can go |
| The chapel latch | The bandage wound around it, visible as Ansel closes the door |

The pattern glyphs are a **default** addition to the art direction's caption text, which is kept word for word.

### Captions
- Speech: `Berta — Mind the basin. I've only got the one.` The speaker's name can be hidden for reader tests (D-13).
- Sounds: in brackets, the noun first and then the source phrase. A repeat of a recent pattern opens with "Same" ([05](05-systems.md#sound)).
- Calls and answers carry their rhythm glyph.
- Captions sit in a band at the bottom of the frame, on a translucent backing, at a size set in the options (M7).

---

### Mix
| Rule | Default |
| --- | --- |
| Groups | Dialogue, effects, ambience, music, into master |
| Under dialogue | Ambience and music duck 6 dB. Effects are never ducked, so a copy is never hidden by a line. |
| Over the listener | Dialogue must stay intelligible [AD: Sound below the floor]. Check in M5 with the listener copying during S3's lines. |
| The landing | Music off; room tone barely above silence |
| Stings | None on story beats [AD: Frame 4] |
| Panning | Stereo, from the perceived source ([02](02-technical-architecture.md#audio)) |
| Loudness | −16 LUFS integrated, −1 dBTP peak, for a web build |

### Voices
- **Cast for the slice:** Pepin, Ansel, Berta, Ogden, Garda and three villagers. The woman in the sickbed only whistles. The carrier is not voiced (D-10).
- **Temporary voices** (scratch reads, or synthesized speech used only for timing) are allowed in M4 and M5, tagged TEMP, and never shipped.
- **Direction notes** to carry into the session:
  - Berta listens to the building while someone is speaking and answers as if both were equally entitled to her attention [AD: Costume and performance].
  - Ogden speaks to three tables while drawing a clean mug [AD: Costume and performance].
  - "What would tomorrow pay?" must cost Ansel something to ask. If it plays like a lesson Pepin was always going to learn, try the pause with Ansel already reaching for the tea [CR: Rubric after revision, Next reading].

---

### Placeholder synthesis
Used from M1's spike to M6. Each recipe lives in `content/cues/` beside the cue it stands in for.

| Sound | Recipe |
| --- | --- |
| Whistles | Sine at the note pitch, 5 Hz vibrato of ±10 cents, 15 ms attack, 40 ms release. Ansel's break: the gain drops to zero for 35 ms at 55% of the long note. |
| Tap on iron | 30 ms burst of noise band-passed at 3 kHz, plus a 2.2 kHz ping decaying over 120 ms |
| Knock on wood | 60 ms of low-passed noise over a 180 Hz thump |
| Breath | Noise band-passed between 1 and 3 kHz, swelling over 250 ms |
| Grit | High-passed crackle, 300 ms |
| Chain | Clicks at random 30–60 ms intervals, filtered |
| Grinding | Brown noise with slow amplitude wobble |
| Clock | Two clicks with programmable spacing, so the crooked and even patterns share a recipe |
| Town strings | Karplus–Strong plucked string |

### Recording list (M6)
- **Whistles.** Pepin's call on a tin whistle. The carrier's call on the tin whistle, and through the teeth for the version Ansel teaches. Ansel's answer through his teeth, with the small break in the long note. The sickbed answer. Choose one take of each as canonical; the listener's copies reuse it.
- **The lift.** Chain running taut and rattling idle; guide knocks; clay grinding; the jar's clink; boards settling; the catch; a pebble falling onto boards far below and onto stone; the chip's single bounce.
- **Hands and stone.** Taps on iron; knocks on oak; cloth scraping through stone; cloth tearing; bone on stone; bones collapsing; the bar drawn.
- **Town.** Chalk writing and wiping; a cup on wood; a drawer; a scroll rolled; the clock crooked and even, recorded inside and from the square; a chair scraping, heard across the square; a loaf chopped; an iron gate's blow.
- **Breath.** The listener's shallow intake; Berta counting floors.
- **Room tones.** Town wind and life; the tavern hearth and murmur; the landing near silence; the stair; cellar drips; air in the shaft.
- **Music.** Spare plucked strings for morning, evening and supper in town.
