import { PILLAR, ROOM_HEIGHT, ROOM_WIDTH } from "../../sim";
import { HEIGHT, WIDTH, tileToScreen } from "./projection";

type Brush = CanvasRenderingContext2D;
type Point = [number, number];
export function polygon(c: Brush, color: string, points: Point[]) {
  c.fillStyle = color;
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fill();
}

export function line(c: Brush, color: string, points: Point[], width = 1) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
}

export function grains(seed: number) {
  // Local repeatable surface texture; this never consumes the simulation's random stream.
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function glow(
  c: Brush,
  x: number,
  y: number,
  r: number,
  inner: string,
  outer: string,
) {
  const grad = c.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  c.fillStyle = grad;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}

function floor(c: Brush) {
  const rand = grains(2031);
  for (let y = 0; y < ROOM_HEIGHT; y++) {
    for (let x = 0; x < ROOM_WIDTH; x++) {
      const p = tileToScreen({ x, y });
      c.save();
      c.translate(p.x, p.y);
      const shade = Math.round(
        56 + rand() * 13 + 13 * Math.cos(x * 0.62) * Math.cos(y * 0.41),
      );
      polygon(c, `rgb(${shade + 13},${shade + 10},${shade + 5})`, [
        [-31, 0],
        [-1, -15],
        [29, -1],
        [30, 1],
        [0, 15],
        [-29, 2],
      ]);
      line(c, "#b0a28a50", [
        [-30, 0],
        [-1, -14],
        [12, -8],
      ]);
      line(c, "#1517198c", [
        [30, 1],
        [1, 16],
        [-16, 8],
      ]);
      for (let i = 0; i < 38; i++) {
        const u = rand() - 0.5,
          v = rand() - 0.5;
        c.fillStyle = i % 3 === 0 ? "#dfd2b627" : "#1619152e";
        c.fillRect((u - v) * 29, (u + v) * 14, 1 + rand() * 3, 1);
      }
      if (rand() > 0.62)
        line(c, "#22231d78", [
          [-18, -6],
          [-12, -2],
          [-3, -3],
          [0, 0],
          [7, 0],
        ]);
      c.restore();
    }
  }
  // Weathered double course set into the flagstones.
  const ring: Point[] = [
    [480, 165],
    [723, 287],
    [480, 408],
    [237, 287],
    [480, 165],
  ];
  line(c, "#c3ae7f65", ring, 1);
  line(
    c,
    "#231f1b99",
    ring.map(([x, y]) => [x, y + 2]),
    1,
  );
}

export function pointed(
  c: Brush,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string,
) {
  const w = width / 2;
  c.beginPath();
  c.moveTo(x - w, y);
  c.lineTo(x - w, y - height * 0.58);
  c.quadraticCurveTo(x - w, y - height * 0.82, x, y - height);
  c.quadraticCurveTo(x + w, y - height * 0.82, x + w, y - height * 0.58);
  c.lineTo(x + w, y);
  c.closePath();
  c.fillStyle = color;
  c.fill();
}

export function doorway(c: Brush, x: number) {
  pointed(c, x, 0, 67, 97, "#24231e");
  pointed(c, x, 0, 61, 92, "#817765");
  pointed(c, x, 0, 55, 87, "#3a3730");
  pointed(c, x, 0, 49, 81, "#181b19");
  c.save();
  c.clip();
  for (let i = -24; i < 24; i += 6) {
    c.fillStyle = i % 4 === 0 ? "#413b2d" : "#353025";
    c.fillRect(x + i, -81, 5, 82);
    line(c, "#ad916036", [
      [x + i + 1, -71],
      [x + i + 1, -44],
      [x + i + 2, -12],
    ]);
  }
  c.fillStyle = "#232420";
  c.fillRect(x - 24, -42, 48, 4);
  c.fillRect(x - 24, -14, 48, 3);
  line(c, "#cbc1a450", [
    [x - 22, -42],
    [x + 21, -42],
  ]);
  c.restore();
  polygon(c, "#c8bda0", [
    [x + 13, -36],
    [x + 18, -36],
    [x + 17, -26],
    [x + 15, -18],
    [x + 12, -19],
  ]);
  line(c, "#b99663", [
    [x - 21, -1],
    [x + 22, -1],
  ]);
}

export function windowLight(c: Brush, x: number) {
  pointed(c, x, -38, 34, 68, "#746e60");
  pointed(c, x, -40, 29, 62, "#262c2b");
  pointed(c, x, -41, 23, 56, "#8a8b78");
  c.save();
  c.clip();
  for (let i = -70; i < 70; i += 9) {
    line(
      c,
      "#4c514b",
      [
        [x - 24, -67 + i],
        [x + 24, -99 + i],
      ],
      1.4,
    );
    line(
      c,
      "#444b46",
      [
        [x - 24, -94 + i],
        [x + 24, -62 + i],
      ],
      1.4,
    );
  }
  c.fillStyle = "#474a40";
  c.fillRect(x - 1, -108, 3, 67);
  c.restore();
  polygon(c, "#777565", [
    [x - 21, -39],
    [x + 20, -39],
    [x + 22, -36],
    [x - 20, -36],
  ]);
}

function wall(c: Brush, left: boolean) {
  const rand = grains(left ? 721 : 843);
  c.save();
  c.transform(1, left ? -0.5 : 0.5, 0, 1, left ? 224 : 480, left ? 287 : 159);
  c.fillStyle = "#252622";
  c.fillRect(0, -116, 256, 118);
  for (let row = 0; row < 9; row++) {
    const top = -116 + row * 13;
    let x = row % 2 === 0 ? 0 : -15;
    while (x < 256) {
      const w = Math.floor(23 + rand() * 17);
      const a = Math.max(0, x),
        b = Math.min(256, x + w - 1);
      const tone = Math.floor((left ? 58 : 43) + rand() * 15);
      polygon(c, `rgb(${tone + 8},${tone + 7},${tone + 2})`, [
        [a, top + 1],
        [b - 1, top],
        [b, top + 2],
        [b, top + 11],
        [a + 1, top + 12],
        [a, top + 9],
      ]);
      line(c, "#d2c7a92d", [
        [a + 2, top + 1],
        [b - 3, top + 1],
      ]);
      for (let i = 0; i < 11; i++) {
        c.fillStyle = i % 3 ? "#16181732" : "#d4c7a82b";
        c.fillRect(
          a + rand() * (b - a),
          top + 2 + rand() * 8,
          1 + rand() * 3,
          1,
        );
      }
      x += w;
    }
  }
  for (const y of [-114, -110, -18, -14, -2]) {
    c.fillStyle = y === -14 ? "#282923" : "#8a857249";
    c.fillRect(0, y, 256, 2);
  }
  if (left) {
    doorway(c, 105);
    // A smoke-darkened oil sconce casts the only warm pool in the room.
    glow(c, 177, -62, 58, "#ffaf497f", "#bb752c00");
    line(
      c,
      "#1e211c",
      [
        [172, -51],
        [178, -49],
        [181, -55],
      ],
      3,
    );
    polygon(c, "#2a251d", [
      [170, -59],
      [185, -59],
      [182, -53],
      [175, -53],
    ]);
    polygon(c, "#d8a85c", [
      [175, -60],
      [177, -66],
      [179, -73],
      [181, -64],
      [181, -59],
    ]);
    polygon(c, "#f0d18c", [
      [177, -59],
      [178, -64],
      [180, -60],
    ]);
  } else {
    windowLight(c, 108);
    windowLight(c, 150);
  }
  for (const x of [2, 251]) {
    c.fillStyle = "#403f37";
    c.fillRect(x, -118, 4, 118);
    c.fillStyle = "#8b86764d";
    c.fillRect(x, -116, 1, 112);
  }
  c.restore();
}

export function drawPillar(c: Brush) {
  const p = tileToScreen(PILLAR);
  c.save();
  c.translate(p.x, p.y);
  const tiers = [
    { w: 24, h: 4, z: 0 },
    { w: 20, h: 5, z: 4 },
    { w: 16, h: 5, z: 9 },
    { w: 13, h: 55, z: 14 },
    { w: 16, h: 3, z: 69 },
    { w: 19, h: 6, z: 72 },
    { w: 23, h: 6, z: 78 },
  ];
  for (const { w, h, z } of tiers) {
    const base = -z,
      top = -z - h,
      dy = w / 2;
    polygon(c, "#807a68", [
      [-w, top],
      [0, top - dy],
      [w, top],
      [0, top + dy],
    ]);
    polygon(c, "#696553", [
      [-w, top],
      [0, top + dy],
      [0, base + dy],
      [-w, base],
    ]);
    polygon(c, "#45483f", [
      [0, top + dy],
      [w, top],
      [w, base],
      [0, base + dy],
    ]);
    line(c, "#aca18b99", [
      [-w, top + 0.5],
      [0, top + dy + 0.5],
      [w, top + 0.5],
    ]);
  }
  for (const x of [-10, -6, -2, 4, 9]) {
    const y = Math.abs(x) * -0.5;
    line(
      c,
      "#292e2770",
      [
        [x, -62 + y],
        [x, -11 + y],
      ],
      2,
    );
    line(c, "#9a97804d", [
      [x + 1, -62 + y],
      [x + 1, -11 + y],
    ]);
  }
  line(c, "#272a2777", [
    [-18, -4],
    [0, 5],
    [16, -3],
  ]);
  c.restore();
}

export function drawScenery(c: Brush) {
  c.fillStyle = "#141616";
  c.fillRect(0, 0, WIDTH, HEIGHT);
  glow(c, 462, 272, 400, "#33342d", "#191c1900");
  // Cutaway depth below the two near sides of the foundation.
  polygon(c, "#2e2e27", [
    [224, 287],
    [480, 415],
    [480, 432],
    [224, 304],
  ]);
  polygon(c, "#222622", [
    [480, 415],
    [736, 287],
    [736, 304],
    [480, 432],
  ]);
  floor(c);
  c.save();
  c.beginPath();
  c.moveTo(480, 159);
  c.lineTo(736, 287);
  c.lineTo(480, 415);
  c.lineTo(224, 287);
  c.closePath();
  c.clip();
  glow(c, 400, 209, 136, "#e5954c45", "#b3744300");
  glow(c, 683, 299, 180, "#141c248c", "#18202600");
  // Warm light escaping the sill breaks across joints in the stone.
  polygon(c, "#e3c28374", [
    [310, 245],
    [318, 241],
    [367, 256],
    [351, 259],
  ]);
  polygon(c, "#caa57241", [
    [352, 259],
    [368, 257],
    [411, 271],
    [393, 270],
  ]);
  c.restore();
  wall(c, true);
  wall(c, false);
  // Reflected window light falls across the same paving on every visit.
  polygon(c, "#b1ad8a16", [
    [557, 207],
    [590, 223],
    [460, 313],
    [423, 297],
  ]);
  polygon(c, "#b1ad8a0d", [
    [599, 230],
    [615, 238],
    [484, 329],
    [464, 318],
  ]);
  const p = tileToScreen(PILLAR);
  polygon(c, "#11181452", [
    [p.x - 20, p.y - 1],
    [p.x + 5, p.y - 12],
    [p.x + 66, p.y + 4],
    [p.x + 52, p.y + 16],
    [p.x + 19, p.y + 14],
  ]);
}
