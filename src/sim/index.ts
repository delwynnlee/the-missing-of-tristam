import { findRoute, isWalkable, START, type Tile } from "./world";
export {
  isWalkable,
  PILLAR,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  START,
  type Tile,
} from "./world";

export const TICKS_PER_SECOND = 60;
export const TICKS_PER_TILE = TICKS_PER_SECOND / 3;
const DIAGONAL_TICKS = Math.round(TICKS_PER_TILE * Math.SQRT2);

export interface Ledger {
  readonly schema: 1;
  readonly space: "test_room";
  readonly tick: number;
  readonly tile: Tile;
  readonly route: readonly Tile[];
  readonly segmentTick: number;
  readonly rng: number;
}

export interface WalkCommand {
  readonly tick: number;
  readonly move: Tile;
}

export interface SimEvent {
  readonly kind: "footstep";
  readonly tick: number;
  readonly source: "carrier";
  readonly perceivedSource: "underfoot";
  readonly tile: Tile;
  readonly caption: "Footstep on stone";
  readonly variant: number;
}

function duration(from: Tile, to: Tile): number {
  return from.x !== to.x && from.y !== to.y ? DIAGONAL_TICKS : TICKS_PER_TILE;
}

export class Simulation {
  readonly seed: number;
  private state: Ledger;
  private readonly commandLog: WalkCommand[] = [];
  private readonly eventLog: SimEvent[] = [];
  private cursor = 0;

  constructor(seed = 1) {
    this.seed = seed >>> 0;
    this.state = {
      schema: 1,
      space: "test_room",
      tick: 0,
      tile: { ...START },
      route: [],
      segmentTick: 0,
      rng: this.seed,
    };
  }

  get ledger(): Ledger {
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
    const fraction = segmentTick / duration(tile, next);
    return {
      x: tile.x + (next.x - tile.x) * fraction,
      y: tile.y + (next.y - tile.y) * fraction,
    };
  }

  walkTo(move: Tile): void {
    if (isWalkable(move))
      this.commandLog.push({ tick: this.state.tick + 1, move: { ...move } });
  }

  step(): SimEvent[] {
    const tick = this.state.tick + 1;
    let { tile, route, segmentTick, rng } = this.state;
    while (
      this.cursor < this.commandLog.length &&
      this.commandLog[this.cursor]!.tick === tick
    ) {
      const { move } = this.commandLog[this.cursor++]!;
      // Finish the step underfoot when the player redirects mid-stride.
      const underway = segmentTick > 0 ? route[0] : undefined;
      route = underway
        ? [underway, ...findRoute(underway, move)]
        : findRoute(tile, move);
    }

    const next = route[0];
    const emitted: SimEvent[] = [];
    if (next && ++segmentTick >= duration(tile, next)) {
      tile = next;
      route = route.slice(1);
      segmentTick = 0;
      rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
      const event: SimEvent = {
        kind: "footstep",
        tick,
        source: "carrier",
        perceivedSource: "underfoot",
        tile,
        caption: "Footstep on stone",
        variant: rng >>> 30,
      };
      emitted.push(event);
      this.eventLog.push(event);
    }
    this.state = { ...this.state, tick, tile, route, segmentTick, rng };
    return emitted;
  }

  hash(): string {
    const json = JSON.stringify(this.state);
    let hash = 2166136261;
    for (let i = 0; i < json.length; i++) {
      hash = Math.imul(hash ^ json.charCodeAt(i), 16777619) >>> 0;
    }
    return hash.toString(16).padStart(8, "0");
  }

  static replay(
    seed: number,
    commands: readonly WalkCommand[],
    untilTick: number,
  ): Simulation {
    if (!Number.isSafeInteger(untilTick) || untilTick < 0)
      throw new Error("Invalid replay end tick");
    const sim = new Simulation(seed);
    let cursor = 0;
    for (let tick = 1; tick <= untilTick; tick++) {
      while (cursor < commands.length && commands[cursor]!.tick === tick) {
        sim.walkTo(commands[cursor++]!.move);
      }
      sim.step();
    }
    return sim;
  }
}
