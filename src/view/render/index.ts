import { PILLAR, ROOM_WIDTH, ROOM_HEIGHT, type Tile } from "../../sim";
import { HEIGHT, WIDTH, tileToScreen } from "./projection";
import { drawScenery, drawPillar, polygon, line } from "./stonework";
import { drawCarrier } from "./carrier";

export {
  WIDTH,
  HEIGHT,
  tileToScreen,
  screenToTile,
  type Tile,
} from "./projection";

export interface RoomFrame {
  carrier: Tile;
  hover?: Tile | null;
  destination?: Tile | null;
  grayscale?: boolean;
  time?: number;
  facesRight?: boolean;
}

let backdrop: HTMLCanvasElement | undefined;
let composite: HTMLCanvasElement | undefined;

function surface() {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx)
    throw new Error("This browser could not start the Canvas 2D renderer.");
  return { canvas, ctx };
}

function marker(ctx: CanvasRenderingContext2D, tile: Tile, selected: boolean) {
  if (
    tile.x < 0 ||
    tile.y < 0 ||
    tile.x >= ROOM_WIDTH ||
    tile.y >= ROOM_HEIGHT ||
    (tile.x === PILLAR.x && tile.y === PILLAR.y)
  )
    return;
  const p = tileToScreen(tile);
  ctx.save();
  ctx.translate(p.x, p.y);
  polygon(ctx, selected ? "#d5ba7929" : "#ead4a21a", [
    [-28, 0],
    [0, -14],
    [28, 0],
    [0, 14],
  ]);
  const ink = selected ? "#ddc898" : "#acac94ad";
  line(ctx, ink, [
    [-20, -4],
    [-28, 0],
    [-20, 4],
  ]);
  line(ctx, ink, [
    [20, -4],
    [28, 0],
    [20, 4],
  ]);
  line(ctx, ink, [
    [-7, -10.5],
    [0, -14],
    [7, -10.5],
  ]);
  line(ctx, ink, [
    [-7, 10.5],
    [0, 14],
    [7, 10.5],
  ]);
  ctx.restore();
}

export function drawRoom(target: CanvasRenderingContext2D, frame: RoomFrame) {
  if (!backdrop) {
    const still = surface();
    drawScenery(still.ctx);
    backdrop = still.canvas;
  }
  // Apply the grayscale audit once to the finished scene, including its lighting and marks.
  composite ??= surface().canvas;
  const ctx = composite.getContext("2d")!;
  ctx.drawImage(backdrop, 0, 0);
  if (frame.hover) marker(ctx, frame.hover, false);
  if (frame.destination) marker(ctx, frame.destination, true);
  const p = tileToScreen(frame.carrier);
  const positionInStep = Math.max(
    Math.abs(frame.carrier.x - Math.round(frame.carrier.x)),
    Math.abs(frame.carrier.y - Math.round(frame.carrier.y)),
  );
  const stride =
    positionInStep *
    6 *
    Math.sin((frame.carrier.x + frame.carrier.y) * Math.PI);
  const behind = frame.carrier.x + frame.carrier.y < PILLAR.x + PILLAR.y;
  if (behind) drawCarrier(ctx, p.x, p.y, stride, frame.facesRight ?? false);
  drawPillar(ctx);
  if (!behind) drawCarrier(ctx, p.x, p.y, stride, frame.facesRight ?? false);
  target.save();
  target.filter = frame.grayscale ? "grayscale(1)" : "none";
  target.drawImage(composite, 0, 0);
  target.restore();
}
