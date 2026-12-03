import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  findRoute,
  FRAMES,
  SPACES,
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

const routeDoc = readFileSync(
  new URL("../execution/04-route-and-spaces.md", import.meta.url),
  "utf8",
);
const spaceTable = routeDoc.split("### Spaces")[1].split("**Orientation.**")[0];
const requiredRooms = Array.from(
  spaceTable.matchAll(/^\| `([a-z_]+)` \|/gm),
  (match) => match[1],
);
const spaces = Object.values(SPACES);

const tempInspections = spaces
  .filter((space) => space.id !== "test_room")
  .flatMap((space) => space.objects)
  .filter((object) => object.temp);
console.info(`M1 greybox: ${tempInspections.length} TEMP inspection lines.`);

describe("M1 greybox content", () => {
  it("includes every space in the oil route design", () => {
    expect(requiredRooms).toHaveLength(13);
    expect(spaces.map((space) => space.id)).toEqual(
      expect.arrayContaining(requiredRooms),
    );
  });

  for (const space of spaces) {
    it(`can reach every exit and inspect every object in ${space.id}`, () => {
      const targets = [
        ...space.exits.map((exit) => exit.tile),
        ...space.objects.map((object) => object.approach),
      ];
      expect(isWalkable(space.spawn, space.id)).toBe(true);
      for (const tile of targets) {
        expect(isWalkable(tile, space.id)).toBe(true);
        if (tile.x !== space.spawn.x || tile.y !== space.spawn.y) {
          expect(findRoute(space.spawn, tile, space.id).at(-1)).toEqual(tile);
        }
      }
      const ids = space.objects.map((object) => object.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const object of space.objects) {
        expect(object.label.trim()).not.toBe("");
        expect(object.inspect.trim()).not.toBe("");
      }
    });
  }

  it("connects both ends of each doorway, stair and passage in the design", () => {
    const pairs = routeDoc.matchAll(
      /^\| (C\d{2}) \| `([a-z_]+)` ↔ `([a-z_]+)` \|/gm,
    );
    let count = 0;
    for (const [, id, from, to] of pairs) {
      count++;
      for (const [start, end] of [
        [from, to],
        [to, from],
      ]) {
        const room = spaces.find((space) => space.id === start);
        expect(room?.exits).toEqual(
          expect.arrayContaining([expect.objectContaining({ id, to: end })]),
        );
      }
    }
    expect(count).toBe(10);
  });

  it("lands on a walkable tile and has a way back at every fixed connection", () => {
    for (const space of spaces) {
      for (const exit of space.exits) {
        const destination = SPACES[exit.to];
        expect(isWalkable(exit.arrival, destination.id)).toBe(true);
        expect(
          destination.exits.some(
            (back) => back.to === space.id && back.id === exit.id,
          ),
        ).toBe(true);
      }
    }
  });

  it("stages F1 through F6 at walkable positions in the authored rooms", () => {
    expect(Object.keys(FRAMES).sort()).toEqual([
      "F1",
      "F2",
      "F3",
      "F4",
      "F5",
      "F6",
    ]);
    for (const frame of Object.values(FRAMES)) {
      expect(isWalkable(frame.tile, frame.space)).toBe(true);
    }
    expect([
      FRAMES.F1.space,
      FRAMES.F2.space,
      FRAMES.F3.space,
      FRAMES.F4.space,
      FRAMES.F6.space,
    ]).toEqual([
      "pepins",
      "public_stair",
      "chapel_landing",
      "chapel_landing",
      "ogdens",
    ]);
  });
});
