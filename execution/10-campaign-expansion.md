# The Missing of Tristram
## 10 · Campaign expansion

The second and third movements exist as treatment [ST: M2] [ST: M3] and as character histories [CH]. None of their scenes has been through the four design rounds yet, and none will be built until it has (D-01). This document does three things: it lists what each movement will ask of the build, it tracks the threads that run across rescues, and it names the constraints those threads already place on the slice.

The order follows the scope document: "widen to Odo's stair and the stable hands omitted from the slate, then to the iron gate and Marta" [WS: Where to begin].

---

### Constraints the slice must already respect
| Constraint | Why | Where enforced |
| --- | --- | --- |
| Marta's name stays on the slate until the final descent. No scene may wipe it. | [CH: Marta] | Content lint rule on `town.slate` |
| A saved scroll stays usable, and wrapped if Berta wrapped it. | The portal route for Marta [ST: M3] | `r1.scroll`, `r1.scrollWrapped` carried |
| Ansel's answer after breakfast can't take him out of Tristram before the finale. | He braces Marta at the gate [ST: M3] | Q-08 |
| The old clock part stays in Berta's apron. | Odo holds it when he mourns the crooked tick [CR: Paper walkthroughs] | `town.clockPart` carried |
| The prologue's gate is framed tightly. | Its geography belongs to the finale, which isn't designed yet | `gate_memory` ([04](04-route-and-spaces.md#spaces)) |
| The receiving-door shortcut persists. | Later descents can start there [CR: Paper walkthroughs] | `r1.streetBar` carried |

---

### M8 · The people who slept on the stair
**From the treatment** [ST: M2] [CH: Odo] [CH: Farnham] [CH: Griswold] [CH: Ogden]
- Garda sets out three bowls. Her book of unpaid suppers shows three stable hands missing from Ogden's list.
- Farnham lays nutshells on the table to show where the search party split: two shells for Griswold, one where Farnham last saw him and one where he heard him later. A player can search two passages on that evidence, or distrust it and follow the stable boy's boot scrapes and a thread of sacking caught on the old vestry wall.
- At the wall Odo feeds his mallet handle through a hole, and someone on the far side takes hold.
- Two ways to free the stable boy: take Odo to fetch his daughter, or leave him in contact while the carrier fetches her. She takes charge of the reopening either way.
- At the tavern the boy asks for onions for his sister. The other two stable hands left with the horses; Garda wraps bread for the next carter heading that way.
- A shield found on this descent: Griswold reads his marks on it, before or after Farnham asks who had it last. In one order the carrier interrupts a mother putting on her shawl.

**New spaces.** The vestry; Odo's wall and the sealed stair behind it, where people with leaking roofs once slept; the passages where the search party split.

**New systems**
| Need | Build approach |
| --- | --- |
| Testimony that separates seeing from hearing | `carrier.knows` and per-character knowledge entries tagged *seen* or *heard*, with the witness and what they could have perceived [WS: How the agents should work] ([02](02-technical-architecture.md#room-for-the-later-movements)) |
| Farnham's nutshell model | An interactable table model the player can inspect but not "correct"; Ogden once tried to tidy it and Farnham swept it to the floor [CH: Farnham] |
| A trail for a player who distrusts testimony | Inspectable boot scrapes and a sacking thread, as clue interactables |
| A two-sided wall | Taps passing through masonry; the handle through the hole; the daughter's chalk marks showing which bricks give; Odo holding the candle while she guides his wrist [CH: Odo] [AD: Costume and performance] |
| Order that changes a scene | `history` and the `before` condition, for the shield and the dice |
| The wooden bird | Requires `town.clockPart` and the first evening Odo and Berta both attend [CR: ledger, Who is home] |

**Questions for the design rounds.** Is the listener present on this descent? Where exactly is the shield found? Which other names leave the slate in this movement (Q-01)?

---

### M9 · What the axle cost
**From the treatment** [ST: M3] [CH: Lazarus] [CH: Marta]
- Beyond the reopened stair, a man keeps the lamp post Lazarus gave him. The carrier can hear him out, or show him Lazarus's draft account with its space for a death toll. He leaves when the carrier agrees to hang the lamp where a child could see it; he asks for it lower, because the prince is quite small.
- Below the lamp, the scored rut of Marta's last turn leads to the inner side of the iron gate.
- Marta has survived in the carters' waiting room on expedition bread and cistern water. The broken shafts pin its door half open; getting her out uses the last of her strength. The ledge the carrier came in by is beyond her.
- The gate crew: Griswold holds the chain between pulls, Odo and his daughter take the weight, Ansel braces Marta, Berta calls the stop from the outer landing, and the carrier has both hands free for Marta.
- "Who paid for the axle?" Two answers, and the last supper depends on which one she heard.
- If the carrier saved the scroll for Marta, it works: the crew is already hauling, and the axle exchange moves to the tavern step, where Berta arrives on a handcart.

**From the art direction.** The near face of the gate takes the dirty orange reflected off the yard. As the bottom edge rises it uncovers a row of villagers' boots, so the carrier sees who came back before seeing a face [AD: road table]. Several people haul at slightly different tempos; when Berta calls the halt, the last sound is one late link settling, and Marta waits for it before she asks about the axle [AD: Sound below the floor]. Marta turns her whole upper body to look back, even when it hurts, and asks about the axle in the tone of checking a delivery [AD: Costume and performance].

**New spaces.** The lamp keeper's crossing; the rut passage; the carters' waiting room and the delivery yard cistern; both faces of the iron gate; the outer landing; the stretch of Odo's stair that reaches the gate chain.

**New systems**
| Need | Build approach |
| --- | --- |
| A haul by several people at their own tempos, stopped by one voice | A group set piece with per-actor timing and a stop call; the late link as its final event |
| A document as evidence | Lazarus's draft account as an item that can be shown to a character |
| Where a lamp hangs | A placement choice with height as the outcome |
| Marta's last strength | Escort with a limited reserve that the waiting-room door spends |
| The two answers | A choice whose result is carried to the last supper |

**The gate crew: what must already be true**
| Who | Does | Requires | Depends on |
| --- | --- | --- | --- |
| Griswold | Holds the chain between pulls | In town | Canon: he survived the massacre [CH: Griswold] |
| Odo and his daughter | Take the weight | Odo home; the wall reopened | M8 |
| Ansel | Braces Marta | Still in Tristram | Q-08 |
| Berta | Calls the stop | A way for a splinted woman to reach the outer landing | Q-15 |
| The carrier | Both hands free for Marta | — | — |
| The chain | Reachable | From Odo's reopened stair | M8 |

---

### Threads across rescues
The scope document's fourth round traces "one object, one relationship, and one piece of information across descents" [WS: Four rounds of development]. This register keeps those traces in one place for the editor.

| Thread | Kind | Begins | Carried by | Pays off |
| --- | --- | --- | --- | --- |
| Pepin's scroll | Object | S1 | `r1.scroll`, `r1.scrollWrapped` | The portal route for Marta (M9) |
| The salt map of the shaft | Information | S5 | `carrier.knows: cradle_call_points` | Open (Q-09) |
| The Kingsport letter | Object | S1 | `r1.letter.at` | Ansel's answer (Q-08) |
| The clock part | Object | S5's evening | `town.clockPart` | Odo's wooden bird (M8) |
| The wheel pin | Object | P0 | `carrier.items` | The carrier's thumb finds it before talk of money; the axle (M9) [AD: Costume and performance] |
| The shield | Object | M8 | — | The mother and her shawl (M8) |
| Lazarus's draft account | Object | The vestry | — | The lamp keeper (M9) |
| The carrier and Marta | Relationship | P0 | Her name on the slate | The axle, the bill of sale, the penny (M9) |
| Pepin and Ansel | Relationship | S1 | The letter; tomorrow's wage | After breakfast (Q-08) |
| Berta and Odo | Relationship | Before the game: the funeral peal [CH: Berta] | The clock | The wooden bird (M8) |
| Farnham and Griswold | Relationship | M8 | The rabbit story [CH: Farnham] | Farnham makes room for him |
| Ogden and Garda | Relationship | P0 | The slate and the supper book | Ogden's welcome to the onion boy [CH: Ogden] |
| The stable hands' road | Information | M8 | — | Bread for the next carter |
| Lazarus's instructions | Information | Before the game | The lamp keeper's post | The lamp hung low (M9) |

### Final cast pass
At the end of round four every one of the ten must be accounted for, Lazarus included through the instructions people still obey [WS: Four rounds of development]. A quiet character can earn their place through one choice only they would make.

| Character | Slice | M8 | M9 |
| --- | --- | --- | --- |
| The carrier | Player | Player | Player |
| Ogden | The slate; supper | The onion boy's welcome | The last supper |
| Lazarus | — | The draft account in the vestry | The lamp keeper's post |
| Farnham | — | The nutshells | — |
| Pepin | S1, S5 | — | — |
| Griswold | — | The shield | The chain |
| Ansel | S3–S5 | — | Bracing Marta |
| Berta | S3–S5 | The wooden bird | The stop call |
| Odo | On the slate | The wall | The weight |
| Marta | Her hand at the gate | — | The rescue and the accounts |

---

### How a movement enters the build
1. **Design rounds one to four** for the rescue, ending in an accepted review note [WS: Four rounds of development].
2. **Execution delta.** Append to the numbered documents, each addition tagged with its source:
   - ledger entries in [03](03-world-state-ledger.md);
   - spaces and connections in [04](04-route-and-spaces.md);
   - systems and set pieces in [05](05-systems.md);
   - scene maps in [06](06-scene-implementation.md);
   - frames and assets in [07](07-art-production.md);
   - cues in [08](08-audio-production.md);
   - walkthroughs from the paper walkthroughs in [09](09-verification-and-playtest.md);
   - new questions in [00](00-decisions-and-open-questions.md).
3. **Build** in the slice's order, compressed: greybox, state and scenes, systems, the whole rescue, the reader gate, art and sound, release.
4. **Join the rescues.** Walk the return to town with different survivors present, and check where everyone stands, what they know, and who could physically raise the gate [WS: Four rounds of development, round 4].
