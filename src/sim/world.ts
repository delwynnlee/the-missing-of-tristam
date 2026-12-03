import { SPACES, type SpaceId, type Tile } from "./route-data";
export * from "./route-data";

export function isWalkable(
  { x, y }: Tile,
  space: SpaceId = "test_room",
): boolean {
  const map = SPACES[space];
  if (
    !Number.isInteger(x) ||
    !Number.isInteger(y) ||
    x < 0 ||
    y < 0 ||
    x >= map.width ||
    y >= map.height
  )
    return false;
  return !map.objects.some(
    (item) =>
      item.tile.x === x &&
      item.tile.y === y &&
      (item.approach.x !== x || item.approach.y !== y),
  );
}

const steps = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
  [1, -1],
  [1, 1],
  [-1, 1],
  [-1, -1],
] as const;

/** The fixed neighbor order makes equal-length detours replay identically. */
export function findRoute(
  start: Tile,
  goal: Tile,
  space: SpaceId = "test_room",
): Tile[] {
  const key = (tile: Tile) => tile.y * SPACES[space].width + tile.x;
  const walkable = (tile: Tile) => isWalkable(tile, space);
  if (!walkable(start) || !walkable(goal)) return [];

  const queue = [start];
  const cameFrom = new Map<number, Tile | null>([[key(start), null]]);

  for (let i = 0; i < queue.length; i++) {
    const tile = queue[i]!;
    if (tile.x === goal.x && tile.y === goal.y) {
      const route: Tile[] = [];
      let cursor = tile;
      let parent = cameFrom.get(key(cursor));
      while (parent) {
        route.push(cursor);
        cursor = parent;
        parent = cameFrom.get(key(cursor));
      }
      return route.reverse();
    }

    for (const [dx, dy] of steps) {
      const next = { x: tile.x + dx, y: tile.y + dy };
      if (!walkable(next) || cameFrom.has(key(next))) continue;
      if (
        dx !== 0 &&
        dy !== 0 &&
        (!walkable({ x: next.x, y: tile.y }) ||
          !walkable({ x: tile.x, y: next.y }))
      )
        continue;
      cameFrom.set(key(next), tile);
      queue.push(next);
    }
  }
  return [];
}
