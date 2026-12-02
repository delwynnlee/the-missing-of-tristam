# The Missing of Tristram
## 02 · Technical architecture

The first rescue is a game about telling a person's whistle from a copy, remembering where a cradle stopped, and noticing who has been doing someone's work. The architecture exists to keep those facts consistent: whatever the player hears, reads in a caption or sees on screen must come from the same event, and whatever they come back to must still be as they left it.

Governs M0 to M4. Decisions D-02, D-03, D-04, D-12 and D-14 in [00](00-decisions-and-open-questions.md) apply throughout.

---

### Principles
1. **The simulation is the only source of perception.** Sounds, captions and visual cues are views of simulation events (D-04). A muted player and a player with headphones receive the same facts.
2. **Content is data.** Spaces, scenes, cues and town changes live in typed data files. Code paths written for one scene are allowed only as named set pieces ("sequences"), and each one is listed in [05](05-systems.md#set-pieces).
3. **Determinism.** A fixed step, a seeded random generator and a command log. Any session can be replayed exactly, which is what makes the walkthrough tests possible.
4. **One ledger.** Every fact that survives a scene lives in the ledger ([03](03-world-state-ledger.md)) and nowhere else. Presentation reads it and never writes it.
5. **Thin presentation.** The renderer and the mixer can be replaced without touching the simulation.

### Stack

| Need | Choice | Notes |
| --- | --- | --- |
| Language | TypeScript, `strict` | Shared types between simulation and content give compile-time checks on scene data. |
| Build and dev server | Vite | Static output for GitHub Pages. |
| Rendering | Custom Canvas 2D in strict TypeScript | The renderer projects simulation tiles, sorts sprites and paints light layers. See D-03 for the conditions to revisit this decision. |
| Audio | Web Audio API, own code | Behind a `Mixer` interface. |
| Logic tests | Vitest | Runs the simulation headless. |
| Playthroughs and audits | Playwright (Chromium) | Drives the game through test hooks; captures frames. |
| CI and hosting | GitHub Actions, GitHub Pages | |
| Runtime dependencies | None | D-14. |

---

### Layers

```text
src/
  sim/            pure TypeScript, no DOM, no timers, no Math.random
    ledger/       schema, initial state, migrations, hashing
    world/        spaces, tile grid, mover classes, pathing, edges
    sound/        sound events, propagation, hearing, caption source naming
    actors/       carrier, party, townsfolk, the listener, the skeleton
    mech/         sill catch, lift, doors and bars, portal, items
    scene/        scene runtime, conditions, effects, set pieces
    time/         days and phases, town rules
    index.ts      createSim(), step(), dispatch(), drainEvents()
  content/        data only, typed against sim/ types
    spaces/  interactables/  scenes/  cues/  rules/  frames/
  view/           everything that touches the DOM, canvas or audio
    render/  mixer/  captions/  ui/  input/
  app/            boot, main loop, saves, settings, debug overlay, test hooks
tests/
  unit/  walkthroughs/  audits/
tools/            content lint, coverage report, frame capture, softlock search
public/assets/    art and audio (D-09)
review/           committed frame captures and review notes
```

| Layer | May import | Must not |
| --- | --- | --- |
| `sim` | `sim` | Touch the DOM, read the clock, call `Math.random` |
| `content` | Types from `sim` | Contain functions; every rule is data |
| `view` | `sim` (read-only state and events), asset references from `content` | Write to the ledger |
| `app` | Everything | Hold game state of its own |

An ESLint `no-restricted-imports` rule enforces the table.

### The loop

```text
input ──► commands ──► sim.step() at 60 Hz ──► events ──┬─► renderer
                            ▲                            ├─► mixer
                         ledger                          ├─► captions
                            │                            └─► test hooks / event log
                  saves at phase boundaries
```

- Input never changes state directly. A click becomes a command such as `{ move: tile }`, `{ interact: id, verb }`, `{ call: 'house' }`, `{ strike: surfaceId }`, `{ toss: tile }` or `{ choose: index }`.
- The simulation advances in fixed 1/60 s ticks. Event timestamps are in ticks. The view interpolates between ticks for smooth movement.
- Every event carries its source, its perceived source for the carrier (see [05: Sound](05-systems.md#sound)), and any caption or visual cue it implies.
- The command log plus the seed reproduces a session. The ledger has a stable hash so tests can compare outcomes.

---

### Data shapes
These are sketches to fix the vocabulary. Field names may change in M0; the separations should not.

```ts
// The ledger: everything that persists. Full list in 03.
type Ledger = {
  schema: number;
  time: { day: number; phase: 'morning' | 'descent' | 'evening' };
  carrier: { name: string; preset: string; items: ItemId[]; clayOnCuffs: boolean; knows: KnowledgeId[] };
  town: TownState;
  r1: RescueOneState;
  history: { id: string; day: number }[];   // append-only, for "which happened first" checks later
};

// A space and how it connects. Full list in 04.
type SpaceDef = {
  id: SpaceId;
  level: 'town' | 'street' | 'chapel' | 'cellar';
  grid: string[];                     // rows of tile codes: walkable, wall, stair, etc.
  edges: EdgeDef[];
  surfaces: { id: string; tile: Tile; material: 'wood' | 'metal' | 'stone' | 'cloth' }[];
  lights: LightDef[];
  camera: { focus: Tile };
};
type EdgeDef = {
  id: string; to: SpaceId; at: Tile; arrive: Tile;
  kind: 'walk' | 'stair' | 'door' | 'squeeze' | 'lift' | 'portal';
  allow: MoverClass[];                // 'healthy' | 'splinted' | 'skeleton' | 'listener'
  sound: { loss: number; muffled: boolean; label: string };   // label feeds captions: "through chapel door"
  when?: Condition;                   // e.g. the street door needs r1.streetBar = 'drawn'
};

// Things the player can act on.
type InteractableDef = {
  id: string; space: SpaceId; tile: Tile;
  verbs: ('inspect' | 'use' | 'take' | 'talk' | 'knock' | 'tap' | 'pull')[];
  when?: Condition;
  on: { [verb: string]: Effect[] };
  inspect?: { caption: string; clue?: true };  // clue: may hold the lightest value in its frame (07)
  sprites: { when?: Condition; sprite: SpriteRef }[];  // state variants come from the ledger
};

// Scenes. Full map in 06.
type SceneDef = {
  id: SceneId; trigger: Trigger; mode: 'held' | 'walk'; once?: true;
  beats: Beat[];
};
type Beat =
  | { line: LineId; who: Speaker; text: string; when?: Condition; src: SourceRef; temp?: true }
  | { choose: { label: string; kind: 'line' | 'action'; when?: Condition; then: Beat[]; src: SourceRef }[] }
  | { direct: Direction; when?: Condition }      // pose, prop change, camera hold
  | { seq: SequenceId }                          // coded set piece, listed in 05
  | { do: Effect[] };

type Condition =
  | { is: [LedgerPath, Value] } | { in: [LedgerPath, Value[]] } | { gte: [LedgerPath, number] }
  | { before: [HistoryId, HistoryId] }
  | { all: Condition[] } | { any: Condition[] } | { not: Condition };

type Effect =
  | { set: [LedgerPath, Value] } | { inc: [LedgerPath, number] }
  | { give: ItemId } | { take: ItemId } | { note: HistoryId }
  | { cue: CueId; from?: EmitterRef } | { scene: SceneId }
  | { place: [ActorId, SpaceId, Tile?] } | { endDay: true };

// Sounds. Full list in 08.
type CueDef = {
  id: CueId;
  kind: 'distinct' | 'continuous' | 'speech' | 'ambient' | 'music';
  pattern?: { pitch: number; ms: number; breakAt?: number }[];  // whistles and taps
  loudness: number;                   // propagation budget in tile-equivalents
  caption: string;                    // "Whistle", "Two taps"; the source phrase is appended by sim
  visual?: VisualCueId;               // required when critical
  critical?: true;                    // a choice depends on it
  asset: { synth?: SynthRecipe; file?: string };
};

// Town changes applied at phase boundaries.
type TownRule = { id: string; on: 'evening' | 'morning'; when: Condition; effects: Effect[]; noticedFrom?: SpaceId };
```

---

### Rendering
- **Projection.** Tile `(x, y)` at height `z` draws at `((x − y) · 32, (x + y) · 16 − z)` at 1×, offset by the camera. 2:1 dimetric, no rotation (D-06).
- **Draw order.** Floor, then back walls, then a depth-sorted list of props, actors and front wall pieces keyed by `x + y` and then `z`, then light layers, effects, captions and interface. Tall props are cut into tile-wide slices so actors sort correctly behind and in front of them.
- **Light.** Each space has authored light layers: multiply for shadow pools and screen for shapes of light, such as the line along the chapel floor [AD: road table]. Light layers can have ledger-driven variants, such as the chair shadow empty or broken up by Berta's splint.
- **State variants.** Sprites are chosen by the first matching `when` in an interactable's list. No sprite swaps from scene code.
- **Held beats.** The camera may push in up to 2× on a focus point and hold. Art is drawn at 2× so detail survives (D-06).
- **Highlight.** Interactables highlight with an outline and a value lift that read in grayscale, never by hue alone [AD: road table].
- **Audit hooks.** A grayscale post-pass, and a luminance map export for the value audit in [09](09-verification-and-playtest.md#visual-audits).

### Audio
- **Groups.** Dialogue, effects, ambience and music, each with a gain, into a master gain.
- **Voice chain.** Each sound event becomes source → distance gain (from the path through the sound graph) → low-pass when the path crosses a muffled edge → stereo pan from the perceived source's horizontal offset on screen → group.
- **Timing.** The mixer schedules each event at `audioNow + (eventTick − simTick) / 60` with a 50 ms look-ahead. Pattern timing, including the half-breath, is sample-accurate.
- **Placeholders.** Until M6, whistles are synthesized sine patterns with slight vibrato, taps and knocks are shaped noise, breath is filtered noise, and the chain is a train of clicks ([08](08-audio-production.md#placeholder-synthesis)).
- **Muting** zeroes the master gain. Events keep flowing to captions and visuals.

### Captions and interface
- Captions subscribe to simulation events. Speech captions show the speaker unless the reader-test toggle hides names. Sound captions use the cue's caption text plus the source phrase the simulation computed, for example "Whistle through chapel door" and "Same whistle, from stair" [AD: Frame 3].
- Choices list the carrier's lines in quotation marks and actions in italics. Choices have no timers.
- A pocket strip shows what the carrier carries: whistle, letter, scroll, wheel pin, pebble.
- No health orbs. During a fight a small vigor bar appears near the carrier and fades afterwards (Q-05).

### Input
Left click moves, interacts or talks. Right click opens the verbs available on what is under the cursor. Keys: `1` call, `2` knock or tap the nearest surface, `3` toss a pebble where one can be tossed, `E` interact, `Tab` cycle nearby interactables, `Space` advance a line, `Esc` pause. Bindings become remappable in M7. Every key and click produces a command; nothing else talks to the simulation.

### Saves
The ledger is serialized to `localStorage` under `tmot.save`, with its schema number. Saves happen at phase boundaries only (D-12), so positions on load are the authored spawn points for that phase. Each schema change ships a migration and a test that loads the previous version.

---

### Debug overlay and test hooks
The overlay shows the ledger with an editor, the sound view (each event's path, the listener's state and anchor), a teleport list, camera presets for F1–F6, the grayscale toggle and the speaker-name toggle.

Development and test builds expose:

```ts
window.__tmot = {
  ledger(): Ledger; hash(): string;
  dispatch(cmd: Command): void;
  runUntil(pred: (e: SimEvent) => boolean, maxTicks: number): SimEvent[];
  set(path: LedgerPath, value: Value): void;
  teleport(space: SpaceId, tile?: Tile): void;
  events(sinceTick?: number): SimEvent[];   // includes caption and visual-cue events
  stage(frame: 'F1' | 'F2' | 'F3' | 'F4' | 'F5' | 'F6'): Promise<void>;
  coverage(): { scenes: Record<string, string[]>; cues: string[] };
};
```

Release builds strip the hooks.

### Content lint
`npm run lint:content` fails the build when:
- a condition or effect names a ledger path or value that doesn't exist;
- a ledger entry is never written, or never read by a condition or a view (unless marked `carry` for a later movement);
- a beat has neither a `src` reference to a design document nor a `temp` tag;
- a cue marked `critical` lacks a caption or a visual;
- an interactable marked `clue` lacks an inspect caption;
- an edge's condition names a missing ledger path;
- any effect could wipe Marta's name from the slate before the final descent [CH: Marta] ([10](10-campaign-expansion.md#constraints-the-slice-must-already-respect)).

It reports the TEMP count and every line whose text duplicates another line's (a guard against two copies of the script drifting apart).

### Build, CI and deploy
On every push and pull request: install, typecheck, lint, unit tests, content lint, Playwright walkthroughs with audio muted, build. After checks pass, publish the tested static build to GitHub Pages. Serve `main` at the project root. Publish playable milestone-branch revisions before merge under `playtest/<commit-sha>/` on the same site. Configure Vite’s asset base for the deployed directory so scripts, sprites and audio load from the project path. Preserve the live root and other active playtest links when publishing a revision. Playwright reports, frame captures and the coverage report are kept as workflow artifacts.

### Budgets
- 60 fps at the logical 960×540 frame on a recent laptop with integrated graphics.
- First room interactive within 3 seconds on broadband; at most 10 MB downloaded before then. Audio streams.
- Memory under 300 MB.

### Not in the slice
Random dungeons, loot, shops and gold, character statistics and levels, multiplayer, camera rotation, general physics, a mobile layout, and translation. Keeping every line in content files leaves translation possible later.

### Room for the later movements
- **Testimony.** `carrier.knows` and a per-character knowledge list, each fact tagged *seen* or *heard*. Farnham's two shells for Griswold need that distinction [CH: Farnham].
- **Order.** `history` and the `before` condition let a scene check which of two things happened first, as Griswold's shield scene requires [ST: M2].
- **Group actions.** The set-piece interface should allow several actors acting to different tempos, for the gate crew [ST: M3] [AD: Sound below the floor].
- **Spaces that open.** Edges already take conditions, so Odo's wall can open into a new space without a new mechanism.
