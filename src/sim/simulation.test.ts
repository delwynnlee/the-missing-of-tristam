import { describe, expect, it } from "vitest";
import { PILLAR, Simulation, START, TICKS_PER_TILE, type Tile } from "./index";
import { findRoute, isWalkable } from "./world";

function advance(sim: Simulation, ticks: number) {
  for (let i = 0; i < ticks; i++) sim.step();
}

describe("test-room simulation", () => {
  it("queues walking on a tick boundary, moves smoothly and emits one footfall per reached tile", () => {
    const sim = new Simulation(1, "test_room");
    const goal = { x: START.x + 1, y: START.y };
    sim.walkTo(goal);
    expect(sim.ledger.tick).toBe(0);
    expect(sim.ledger.tile).toEqual(START);
    expect(sim.commands).toEqual([{ tick: 1, move: goal }]);
    advance(sim, TICKS_PER_TILE / 2);
    expect(sim.position).toEqual({ x: START.x + 0.5, y: START.y });
    expect(sim.events).toEqual([]);
    advance(sim, TICKS_PER_TILE / 2);
    expect(sim.position).toEqual(goal);
    expect(sim.events).toHaveLength(1);
    expect(sim.events[0]).toMatchObject({
      tick: TICKS_PER_TILE,
      kind: "footstep",
      tile: goal,
    });
    expect(sim.step()).toEqual([]);
  });

  it("redirects mid-stride without snapping backward and ignores invalid clicks", () => {
    const sim = new Simulation(1, "test_room");
    sim.walkTo({ x: START.x + 2, y: START.y });
    advance(sim, TICKS_PER_TILE / 2);
    const middle = sim.position;
    sim.walkTo(START);
    sim.walkTo(PILLAR);
    sim.walkTo({ x: -1, y: 0 });
    sim.walkTo({ x: 0.5, y: 0 });
    sim.step();
    expect(sim.position.x).toBeGreaterThan(middle.x);
    advance(sim, 100);
    expect(sim.commands).toHaveLength(2);
    expect(sim.ledger.tile).toEqual(START);
    expect(sim.ledger.route).toEqual([]);
  });

  it("finds a walkable detour without cutting pillar corners", () => {
    let previous: Tile = { x: PILLAR.x - 1, y: PILLAR.y };
    const goal = { x: PILLAR.x + 1, y: PILLAR.y };
    const route = findRoute(previous, goal);
    for (const tile of route) {
      expect(isWalkable(tile)).toBe(true);
      expect(isWalkable({ x: previous.x, y: tile.y })).toBe(true);
      expect(isWalkable({ x: tile.x, y: previous.y })).toBe(true);
      previous = tile;
    }
    expect(previous).toEqual(goal);
    expect(findRoute(goal, PILLAR)).toEqual([]);
  });

  it("replays recorded commands, including same-tick and mid-stride redirects, to the identical ledger hash", () => {
    const sim = new Simulation(1729, "test_room");
    sim.walkTo({ x: 1, y: 0 });
    sim.walkTo({ x: 7, y: 0 });
    advance(sim, 57);
    sim.walkTo({ x: 1, y: 7 });
    advance(sim, 79);
    const recorded = JSON.parse(
      JSON.stringify(sim.commands),
    ) as typeof sim.commands;
    const replay = Simulation.replay(
      sim.seed,
      recorded,
      sim.ledger.tick,
      "test_room",
    );
    expect(replay.hash()).toBe(sim.hash());
    expect(replay.ledger).toEqual(sim.ledger);
    expect(replay.events).toEqual(sim.events);
    expect(
      Simulation.replay(2, recorded, sim.ledger.tick, "test_room").hash(),
    ).not.toBe(sim.hash());
    advance(sim, 140);
    advance(replay, 140);
    expect(replay.hash()).toBe(sim.hash());
  });
});
