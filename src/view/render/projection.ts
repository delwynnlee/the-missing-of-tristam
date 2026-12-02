import type { Tile } from "../../sim";

export type { Tile };
export const WIDTH = 960;
export const HEIGHT = 540;

// D-06 / Q-17. These are logical pixels. The input adapter first removes the CSS scale.
const origin = { x: 480, y: 175 };
export function tileToScreen(tile: Tile): Tile {
  return {
    x: origin.x + (tile.x - tile.y) * 32,
    y: origin.y + (tile.x + tile.y) * 16,
  };
}

export function screenToTile(x: number, y: number): Tile {
  const horizontal = (x - origin.x) / 32;
  const vertical = (y - origin.y) / 16;
  return {
    x: Math.round((vertical + horizontal) / 2),
    y: Math.round((vertical - horizontal) / 2),
  };
}
