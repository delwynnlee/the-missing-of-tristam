export interface Tile {
  readonly x: number;
  readonly y: number;
}

export const ROOM_SOURCE = "execution/01-roadmap.md";
export const ROOM_WIDTH = 8;
export const ROOM_HEIGHT = 8;
export const PILLAR: Tile = { x: 4, y: 3 };
export const START: Tile = { x: 2, y: 5 };

export function isWalkable({ x, y }: Tile): boolean {
  return (
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    y >= 0 &&
    x < ROOM_WIDTH &&
    y < ROOM_HEIGHT &&
    (x !== PILLAR.x || y !== PILLAR.y)
  );
}

function key(tile: Tile): number {
  return tile.y * ROOM_WIDTH + tile.x;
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
export function findRoute(start: Tile, goal: Tile): Tile[] {
  if (!isWalkable(start) || !isWalkable(goal)) return [];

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
      if (!isWalkable(next) || cameFrom.has(key(next))) continue;
      if (
        dx !== 0 &&
        dy !== 0 &&
        (!isWalkable({ x: next.x, y: tile.y }) ||
          !isWalkable({ x: tile.x, y: next.y }))
      )
        continue;
      cameFrom.set(key(next), tile);
      queue.push(next);
    }
  }
  return [];
}
