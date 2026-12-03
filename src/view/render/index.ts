import { PILLAR, SPACES, type SpaceId, type Tile } from "../../sim/world";
import { HEIGHT, WIDTH, tileToScreen, screenToTile } from "./projection";
import { drawScenery, drawPillar, polygon, line } from "./stonework";
import { drawCarrier } from "./carrier";
import { drawBackdrop } from "./backdrop";
import {
  actor,
  drawExitMark,
  objectHeight,
  paintObject,
  type RouteFlags,
  type CueStrength,
} from "./props";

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
  space?: SpaceId;
  stage?: string | null;
  hoveredId?: string | null;
  flags?: RouteFlags;
  cues?: CueStrength;
  party?: boolean;
  pairHome?: boolean;
}

const backdrops = new Map<SpaceId, HTMLCanvasElement>();
let composite: HTMLCanvasElement | undefined;
function surface() {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required to draw the room.");
  return { canvas, ctx };
}

function marker(
  ctx: CanvasRenderingContext2D,
  tile: Tile,
  space: SpaceId,
  selected: boolean,
) {
  const s = SPACES[space];
  if (tile.x < 0 || tile.y < 0 || tile.x >= s.width || tile.y >= s.height)
    return;
  const p = tileToScreen(tile, space);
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

export function pickTarget(
  x: number,
  y: number,
  id: SpaceId = "test_room",
): { id: string; kind: "object" | "exit" } | null {
  const room = SPACES[id],
    tile = screenToTile(x, y, id);
  const exact = room.objects.find(
    (o) => o.tile.x === tile.x && o.tile.y === tile.y,
  );
  if (exact) return { id: exact.id, kind: "object" };
  const exit = room.exits.find(
    (e) => e.tile.x === tile.x && e.tile.y === tile.y,
  );
  if (exit) return { id: exit.to, kind: "exit" };
  const props = [...room.objects].sort(
    (a, b) => b.tile.x + b.tile.y - a.tile.x - a.tile.y,
  );
  for (const o of props) {
    const p = tileToScreen(o.tile, id),
      h = objectHeight(o.id, o.kind);
    const width =
      o.kind === "door"
        ? 29
        : o.kind === "screen"
          ? 39
          : o.kind === "actor"
            ? 12
            : 16;
    if (Math.abs(x - p.x) < width && y > p.y - h && y < p.y)
      return { id: o.id, kind: "object" };
  }
  return null;
}

export function drawRoom(target: CanvasRenderingContext2D, frame: RoomFrame) {
  const space = frame.space ?? "test_room",
    room = SPACES[space];
  let backdrop = backdrops.get(space);
  if (!backdrop) {
    const still = surface();
    if (space === "test_room") drawScenery(still.ctx);
    else drawBackdrop(still.ctx, space);
    backdrops.set(space, still.canvas);
    backdrop = still.canvas;
  }
  composite ??= surface().canvas;
  const ctx = composite.getContext("2d")!;
  ctx.drawImage(backdrop, 0, 0);
  const flags = frame.flags ?? {},
    cues = frame.cues ?? { door: 0, stair: 0 };
  for (const exit of room.exits) {
    const p = tileToScreen(exit.tile, space);
    ctx.save();
    ctx.translate(p.x, p.y);
    drawExitMark(ctx, frame.hoveredId === exit.to);
    ctx.restore();
  }
  if (frame.hover) marker(ctx, frame.hover, space, false);
  if (frame.destination) marker(ctx, frame.destination, space, true);

  // Feet and contact surfaces share one depth order, including people staged for the six held frames.
  const stack: { tile: Tile; paint: () => void }[] = [];
  const add = (tile: Tile, paint: () => void) => stack.push({ tile, paint });
  for (const obj of room.objects) {
    const selected = obj.id === frame.hoveredId,
      p = tileToScreen(obj.tile, space);
    if (obj.id === "pillar") {
      add(PILLAR, () => drawPillar(ctx));
      continue;
    }
    if (
      (frame.party || frame.pairHome) &&
      space === "chapel" &&
      (obj.id === "berta" || obj.id === "ansel")
    )
      continue;
    add(obj.tile, () => {
      ctx.save();
      ctx.translate(p.x, p.y);
      if (selected) {
        ctx.shadowColor = "#f7e4ad";
        ctx.shadowBlur = 4;
        ctx.filter = "brightness(1.25)";
      }
      paintObject(ctx, obj.id, obj.kind, flags, cues, frame.stage);
      ctx.restore();
    });
  }
  function character(
    kind: "berta" | "ansel" | "pepin" | "skeleton",
    tile: Tile,
    pose?: string,
  ) {
    add(tile, () => {
      const p = tileToScreen(tile, space);
      ctx.save();
      ctx.translate(p.x, p.y);
      actor(ctx, kind, pose);
      ctx.restore();
    });
  }
  if (space === "town_square" && frame.pairHome) {
    character("berta", { x: 5, y: 6 });
    character("ansel", { x: 6, y: 6 });
  }
  if (frame.stage === "F2")
    character("skeleton", { x: 0.65, y: 7.33 }, "reach");
  if (frame.stage === "F4") character("berta", { x: 2, y: 6.65 }, "reach");
  if (frame.stage === "F5") {
    character("berta", { x: 2.5, y: 1.4 }, "reach");
    character("ansel", { x: 1.25, y: 2.48 }, "reach");
  } else if (frame.stage === "F6") {
    character("berta", { x: 5.05, y: 3.25 }, "reach");
    character("pepin", { x: 8, y: 6 });
  } else if (frame.party && space !== "test_room" && frame.stage !== "F4") {
    character("berta", { x: frame.carrier.x - 0.65, y: frame.carrier.y + 0.2 });
    character(
      "ansel",
      { x: frame.carrier.x + 0.42, y: frame.carrier.y - 0.45 },
      "reach",
    );
  }
  const p = tileToScreen(frame.carrier, space);
  const positionInStep = Math.max(
    Math.abs(frame.carrier.x - Math.round(frame.carrier.x)),
    Math.abs(frame.carrier.y - Math.round(frame.carrier.y)),
  );
  const stride =
    positionInStep *
    6 *
    Math.sin((frame.carrier.x + frame.carrier.y) * Math.PI);
  add(frame.carrier, () =>
    drawCarrier(ctx, p.x, p.y, stride, frame.facesRight ?? false),
  );
  stack.sort((a, b) => a.tile.x + a.tile.y - b.tile.x - b.tile.y);
  for (const item of stack) item.paint();
  target.save();
  target.filter = frame.grayscale ? "grayscale(1)" : "none";
  target.drawImage(composite, 0, 0);
  target.restore();
}
