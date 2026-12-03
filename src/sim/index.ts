import {
  COPY_DELAY_MS,
  INTAKE_DELAY_MS,
  REPLY_DELAY_MS,
  WHISTLE_MS,
} from "../content/cues/house-call";
import {
  findRoute,
  FRAMES,
  isWalkable,
  SPACES,
  type Exit,
  type FrameId,
  type SpaceId,
  type Tile,
} from "./world";
import { inCathedral, isDock, traversalBlocker, type Dock } from "./transit";
export { traversalBlocker, type Dock } from "./transit";
export {
  FRAMES,
  isWalkable,
  PILLAR,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  SPACES,
  START,
  type FrameId,
  type SpaceId,
  type Tile,
} from "./world";

export const TICKS_PER_SECOND = 60;
export const TICKS_PER_TILE = TICKS_PER_SECOND / 3;
const DIAGONAL_TICKS = Math.round(TICKS_PER_TILE * Math.SQRT2);
const ticks = (ms: number) => Math.ceil((ms * TICKS_PER_SECOND) / 1000);
const REPLY_TICK = ticks(WHISTLE_MS + REPLY_DELAY_MS);
const INTAKE_TICK = REPLY_TICK + ticks(WHISTLE_MS + INTAKE_DELAY_MS);
const COPY_TICK = REPLY_TICK + ticks(WHISTLE_MS + COPY_DELAY_MS);

type TargetAction =
  { enter: string; to?: SpaceId } | { interact: string; verb?: string };

export type Action =
  | TargetAction
  | { move: Tile }
  | { call: true }
  | { portal: true }
  | { stage: FrameId }
  | { restart: true }
  | { previewGate: true };
export type WalkCommand = { readonly tick: number } & Action;

export interface Ledger {
  schema: 2;
  space: SpaceId;
  tick: number;
  tile: Tile;
  route: readonly Tile[];
  segmentTick: number;
  rng: number;
  frame: FrameId | null;
  pending: TargetAction | null;
  scroll: "shelf" | "carried" | "spent";
  runner: "jammed" | "clear";
  streetBar: "barred" | "drawn";
  cradle: Dock;
  chapelDoor: "closed" | "open";
  callTick: number | null;
  party: boolean;
  pairHome: boolean;
  catchTipped: boolean;
  chair: boolean;
  chip: boolean;
  pebbles: number;
}

export interface SimEvent {
  readonly kind: "footstep" | "sound" | "notice" | "travel";
  readonly cue: string;
  readonly tick: number;
  readonly source: string;
  readonly perceivedSource: string;
  readonly tile: Tile;
  readonly caption: string;
  readonly pan: number;
  readonly visual?: "latch" | "dust";
  readonly variant: number;
}

function duration(from: Tile, to: Tile): number {
  return from.x !== to.x && from.y !== to.y ? DIAGONAL_TICKS : TICKS_PER_TILE;
}

function initial(space: SpaceId, rng: number, tick = 0): Ledger {
  return {
    schema: 2,
    space,
    tick,
    tile: { ...SPACES[space].spawn },
    route: [],
    segmentTick: 0,
    rng,
    frame: null,
    pending: null,
    scroll: "shelf",
    runner: "jammed",
    streetBar: "barred",
    cradle: "oil_cellar",
    chapelDoor: "closed",
    callTick: null,
    party: false,
    pairHome: false,
    catchTipped: false,
    chair: false,
    chip: false,
    pebbles: 0,
  };
}

export class Simulation {
  readonly seed: number;
  private state: Ledger;
  private readonly commandLog: WalkCommand[] = [];
  private readonly eventLog: SimEvent[] = [];
  private cursor = 0;

  constructor(seed = 1, start: SpaceId = "town_square") {
    this.seed = seed >>> 0;
    this.state = initial(start, this.seed);
  }

  get ledger(): Readonly<Ledger> {
    return this.state;
  }
  get commands(): readonly WalkCommand[] {
    return this.commandLog;
  }
  get events(): readonly SimEvent[] {
    return this.eventLog;
  }

  get position(): Tile {
    const { tile, route, segmentTick } = this.state;
    const next = route[0];
    if (!next) return tile;
    const fraction =
      segmentTick / (duration(tile, next) * (this.state.party ? 3 : 1));
    return {
      x: tile.x + (next.x - tile.x) * fraction,
      y: tile.y + (next.y - tile.y) * fraction,
    };
  }

  dispatch(action: Action): void {
    if ("move" in action && !isWalkable(action.move, this.state.space)) return;
    this.commandLog.push({
      ...structuredClone(action),
      tick: this.state.tick + 1,
    });
  }

  walkTo(move: Tile): void {
    this.dispatch({ move });
  }
  enter(enter: string, to?: SpaceId): void {
    this.dispatch({ enter, to });
  }
  interact(interact: string, verb?: string): void {
    this.dispatch({ interact, verb });
  }
  call(): void {
    this.dispatch({ call: true });
  }
  portal(): void {
    this.dispatch({ portal: true });
  }
  stage(stage: FrameId): void {
    this.dispatch({ stage });
  }
  previewGate(): void {
    this.dispatch({ previewGate: true });
  }
  restart(): void {
    this.dispatch({ restart: true });
  }

  private emit(
    kind: SimEvent["kind"],
    cue: string,
    caption: string,
    source = "carrier",
    perceivedSource = "",
    pan = 0,
    visual?: SimEvent["visual"],
  ): void {
    this.eventLog.push({
      kind,
      cue,
      caption,
      source,
      perceivedSource,
      pan,
      visual,
      tick: this.state.tick,
      tile: this.state.tile,
      variant: kind === "footstep" ? this.state.rng >>> 30 : 0,
    });
  }

  private notice(caption: string) {
    this.emit("notice", "inspect", caption, "room");
  }

  private arrive(space: SpaceId, tile: Tile, via: string): void {
    Object.assign(this.state, {
      space,
      tile: { ...tile },
      route: [],
      pending: null,
      segmentTick: 0,
      callTick: null,
      frame: null,
    });
    if (space === "town_square" && this.state.party) {
      this.state.party = false;
      this.state.pairHome = true;
    }
    this.emit("travel", via, SPACES[space].label);
  }

  private walk(goal: Tile, pending: TargetAction | null): void {
    const s = this.state;
    const underway = s.segmentTick > 0 ? s.route[0] : undefined;
    const start = underway ?? s.tile;
    const path = findRoute(start, goal, s.space);
    if (!path.length && (start.x !== goal.x || start.y !== goal.y)) return;
    s.route = underway ? [underway, ...path] : path;
    s.pending = pending;
    if (!s.route.length) this.finishAction();
  }

  private exit(id: string, to?: SpaceId): Exit | undefined {
    return SPACES[this.state.space].exits.find(
      (e) => e.id === id && (!to || e.to === to),
    );
  }

  private cross(edge: Exit): void {
    const s = this.state;
    const block = traversalBlocker(s, edge, s.party ? "splinted" : "healthy");
    if (block) return this.notice(block);
    if (edge.id === "C11" && isDock(edge.to)) s.cradle = edge.to;
    this.arrive(edge.to, edge.arrival, edge.id);
  }

  private openPortal(): void {
    const s = this.state;
    if (!inCathedral(s.space))
      return this.notice("The scroll opens from within the cathedral.");
    if (s.scroll !== "carried")
      return this.notice(
        s.scroll === "spent"
          ? "The scroll has been spent."
          : "The scroll is on Pepin's shelf.",
      );
    s.scroll = "spent";
    this.arrive("town_square", SPACES.town_square.spawn, "C12");
  }

  private use(id: string, verb?: string): void {
    const s = this.state;
    const object = SPACES[s.space].objects.find((obj) => obj.id === id);
    if (!object) return;
    const chosen =
      verb ?? object.verbs.find((v) => v !== "inspect") ?? "inspect";
    if (s.pairHome && ["berta", "ansel", "splint"].includes(id))
      return this.notice("Berta and Ansel are back in town.");
    if (chosen === "inspect") {
      let description = object.inspect;
      if (id === "shelf" && s.scroll !== "shelf")
        description = "A pale strip breaks the dust on the empty shelf.";
      if (id === "jar" && s.runner === "clear")
        description = "The jar lies beside the clear timber runner.";
      if (id === "street_door" || id === "street_bar")
        description =
          s.streetBar === "drawn"
            ? "Daylight cuts across the unbarred doorway."
            : "The bar sits heavy against the inside of the street door.";
      if (id === "chapel_door" && s.chapelDoor === "open")
        description = "The open latch is wrapped in clean linen.";
      if (id === "sill_catch" && s.catchTipped)
        description = "The hinged tongue is empty.";
      if (id === "cradle")
        description =
          s.cradle === s.space
            ? "The platform boards meet the worn sill."
            : "The iron sill looks out over an empty stop.";
      if (id === "berta" && s.party)
        description = "Ansel has a hand under Berta’s arm.";
      return this.notice(description);
    }
    if (!object.verbs.includes(chosen))
      return this.notice("That action is unavailable here.");
    if (id === "chapel_door" && chosen === "knock") {
      if (s.chapelDoor === "open")
        return this.notice("The chapel door is already open.");
      s.chapelDoor = "open";
      return this.notice("Berta answers. Ansel lifts the latch.");
    }
    if (id === "shelf" && chosen === "take") {
      if (s.scroll !== "shelf")
        return this.notice("A pale strip shows on the empty shelf.");
      s.scroll = "carried";
      return this.notice("Took the Town Portal scroll.");
    }
    if (id === "jar" && chosen === "use") {
      s.runner = "clear";
      return this.notice("The jar is clear of the runner.");
    }
    if (id === "street_bar" && chosen === "use") {
      s.streetBar = "drawn";
      s.chair = true;
      return this.notice("Street door unbarred. A chair can reach the sill.");
    }
    if (
      (id === "berta" || id === "splint") &&
      (chosen === "join" || chosen === "release")
    ) {
      s.party = chosen === "join";
      return this.notice(
        s.party
          ? "Ansel supports Berta. Take the lift or the portal."
          : "Berta and Ansel wait in the chapel.",
      );
    }
    if (id.startsWith("chain_") && isDock(s.space) && chosen === "pull") {
      if (s.runner === "jammed")
        return this.notice("Clay grinds in the runner below.");
      s.cradle = s.space;
      return this.notice("The cradle settles level with the sill.");
    }
    if (id === "cradle" && chosen === "board") {
      const edge = this.exit("C11");
      if (edge && isDock(s.space)) return this.cross(edge);
    }
    if (id === "sill_catch") {
      if (s.catchTipped) return this.notice("The empty catch clacks.");
      s.catchTipped = true;
      s.chip = s.cradle !== "receiving_bay";
      return this.notice(
        s.chip
          ? "A pale chip lands on the cradle boards."
          : "The chip clicks against stone in the cellar.",
      );
    }
    if (id === "rubble") {
      s.pebbles = Math.min(3, s.pebbles + 1);
      return this.notice("Pebbles carried: " + s.pebbles);
    }
    if (id === "stair_top" && chosen === "toss") {
      if (!s.pebbles)
        return this.notice("Take a pebble from the public stair first.");
      s.pebbles--;
      return this.notice("A pebble ticks down the steps.");
    }
    if (id === "sill" && chosen === "tap")
      return this.notice("Two taps ring out from the iron sill.");
    if (chosen === "call") {
      this.startCall();
      return;
    }
    this.notice("This fixture has no further action in the greybox.");
  }

  private finishAction(): void {
    const action = this.state.pending;
    this.state.pending = null;
    if (!action) return;
    if ("interact" in action) this.use(action.interact, action.verb);
    else {
      const edge = this.exit(action.enter, action.to);
      if (edge) this.cross(edge);
    }
  }

  private startCall(): void {
    if (this.state.callTick !== null) return;
    this.state.callTick = this.state.tick;
    this.emit("sound", "house_call", "Whistle", "carrier", "here");
  }

  private scheduleReply(): void {
    const s = this.state;
    if (s.callTick === null) return;
    const age = s.tick - s.callTick;
    if (s.space === "chapel_landing" && !s.party && !s.pairHome) {
      if (age === REPLY_TICK)
        this.emit(
          "sound",
          "door_reply",
          "Whistle through chapel door",
          "Ansel",
          "through chapel door",
          -0.8,
          "latch",
        );
      if (age === INTAKE_TICK)
        this.emit(
          "sound",
          "listener_breath",
          "Intake of breath, from stair",
          "listener",
          "from stair",
          0.8,
          "dust",
        );
      if (age === COPY_TICK)
        this.emit(
          "sound",
          "stair_copy",
          "Same whistle, from stair",
          "listener",
          "from stair",
          0.8,
          "dust",
        );
      if (age >= COPY_TICK + ticks(WHISTLE_MS)) s.callTick = null;
    } else if (age >= ticks(WHISTLE_MS)) s.callTick = null;
  }

  private apply(action: Action): void {
    const s = this.state;
    if ("previewGate" in action) {
      this.state = initial("gate_memory", this.seed, s.tick);
      return;
    }
    if ("restart" in action) {
      this.state = initial("town_square", this.seed, s.tick);
      return;
    }
    if ("stage" in action) {
      const frame = FRAMES[action.stage];
      if (!frame) return;
      this.state = initial(frame.space, this.seed, s.tick);
      Object.assign(this.state, {
        frame: action.stage,
        tile: { ...frame.tile },
      });
      if (action.stage === "F4" || action.stage === "F5") {
        Object.assign(this.state, { party: true, chapelDoor: "open" });
      }
      if (action.stage === "F6") this.state.pairHome = true;
      if (action.stage === "F5")
        Object.assign(this.state, {
          runner: "clear",
          cradle: "chapel_landing",
        });
      return;
    }
    if ("call" in action) return this.startCall();
    if ("portal" in action || ("enter" in action && action.enter === "C12"))
      return this.openPortal();
    if ("move" in action) return this.walk(action.move, null);
    if ("interact" in action) {
      const object = SPACES[s.space].objects.find(
        (o) => o.id === action.interact,
      );
      if (object) this.walk(object.approach, action);
      return;
    }
    const edge = this.exit(action.enter, action.to);
    if (edge) this.walk(edge.tile, action);
  }

  step(): SimEvent[] {
    const from = this.eventLog.length;
    this.state = { ...this.state, tick: this.state.tick + 1 };
    while (
      this.cursor < this.commandLog.length &&
      this.commandLog[this.cursor]!.tick === this.state.tick
    ) {
      this.apply(this.commandLog[this.cursor++]!);
    }
    const s = this.state;
    const next = s.route[0];
    if (next && ++s.segmentTick >= duration(s.tile, next) * (s.party ? 3 : 1)) {
      s.tile = next;
      s.route = s.route.slice(1);
      s.segmentTick = 0;
      s.rng = (Math.imul(s.rng, 1664525) + 1013904223) >>> 0;
      this.emit(
        "footstep",
        "footstep",
        "Footstep on stone",
        "carrier",
        "underfoot",
      );
      if (!s.route.length) this.finishAction();
    }
    this.scheduleReply();
    return this.eventLog.slice(from);
  }

  hash(): string {
    const json = JSON.stringify(this.state);
    let hash = 2166136261;
    for (let i = 0; i < json.length; i++)
      hash = Math.imul(hash ^ json.charCodeAt(i), 16777619) >>> 0;
    return hash.toString(16).padStart(8, "0");
  }

  static replay(
    seed: number,
    commands: readonly WalkCommand[],
    untilTick: number,
    start: SpaceId = "town_square",
  ): Simulation {
    if (!Number.isSafeInteger(untilTick) || untilTick < 0)
      throw new Error("Invalid replay end tick");
    const sim = new Simulation(seed, start);
    let cursor = 0;
    for (let tick = 1; tick <= untilTick; tick++) {
      while (cursor < commands.length && commands[cursor]!.tick === tick)
        sim.dispatch(commands[cursor++]!);
      sim.step();
    }
    return sim;
  }
}
