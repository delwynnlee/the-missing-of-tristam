import { SPACES, type SpaceId, type Tile } from "../../sim/world";

export type { Tile };
export const WIDTH = 960;
export const HEIGHT = 540;

// D-06 / Q-17: one fixed 2:1 camera per space, in logical pixels.
function origin(space?: SpaceId) {
  if (!space || space === "test_room") return { x: 480, y: 175 };
  const { width, height } = SPACES[space];
  return { x: 480 - (width - height) * 16, y: 312 - (width + height - 2) * 8 };
}

export function tileToScreen(tile: Tile, space?: SpaceId): Tile {
  const o = origin(space);
  return { x: o.x + (tile.x - tile.y) * 32, y: o.y + (tile.x + tile.y) * 16 };
}

export function screenToTile(x: number, y: number, space?: SpaceId): Tile {
  const o = origin(space);
  const horizontal = (x - o.x) / 32,
    vertical = (y - o.y) / 16;
  return {
    x: Math.round((vertical + horizontal) / 2),
    y: Math.round((vertical - horizontal) / 2),
  };
}
