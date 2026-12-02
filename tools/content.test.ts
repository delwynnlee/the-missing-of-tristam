import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  findRoute,
  isWalkable,
  PILLAR,
  ROOM_HEIGHT,
  ROOM_SOURCE,
  ROOM_WIDTH,
  START,
} from "../src/sim/world";

describe("M0 room content", () => {
  it("cites the foundation test room in its design source", () => {
    const source = new URL("../" + ROOM_SOURCE, import.meta.url);
    expect(readFileSync(source, "utf8")).toContain("M0 · Foundations");
  });

  it("places the spawn and obstructing pillar inside the room", () => {
    for (const tile of [START, PILLAR]) {
      expect(tile.x).toBeGreaterThanOrEqual(0);
      expect(tile.x).toBeLessThan(ROOM_WIDTH);
      expect(tile.y).toBeGreaterThanOrEqual(0);
      expect(tile.y).toBeLessThan(ROOM_HEIGHT);
    }
    expect(isWalkable(START)).toBe(true);
    expect(isWalkable(PILLAR)).toBe(false);
  });

  it("can reach every walkable tile from the spawn", () => {
    for (let y = 0; y < ROOM_HEIGHT; y++) {
      for (let x = 0; x < ROOM_WIDTH; x++) {
        const tile = { x, y };
        if (!isWalkable(tile) || (x === START.x && y === START.y)) continue;
        expect(findRoute(START, tile).at(-1)).toEqual(tile);
      }
    }
  });
});
