import type { SpaceId } from "../../sim/world";
import { SPACES } from "../../sim/world";
import { WIDTH, HEIGHT, tileToScreen } from "./projection";
import { polygon, line, glow, grains, windowLight } from "./stonework";

type Brush = CanvasRenderingContext2D;
type Pt = [number, number];
function diamond(c: Brush, w: number, h: number, fill: string) {
  polygon(c, fill, [
    [-w, 0],
    [0, -h],
    [w, 0],
    [0, h],
  ]);
}

function masonry(
  c: Brush,
  len: number,
  height: number,
  side: number,
  warm: boolean,
  r: () => number,
) {
  c.fillStyle = warm ? "#37312b" : "#282b29";
  c.fillRect(0, -height, len, height);
  for (let y = -height, row = 0; y < 0; y += 14, row++) {
    for (let x = row % 2 ? -16 : 0; x < len;) {
      const width = Math.floor(26 + r() * 17);
      const start = Math.max(0, x),
        end = Math.min(x + width - 1, len);
      const tone = Math.floor(
        37 + (warm ? 12 : 3) + side * 7 + r() * 15 + (height + y) * 0.05,
      );
      const color = warm
        ? `rgb(${tone + 16},${tone + 9},${tone + 1})`
        : `rgb(${tone + 6},${tone + 7},${tone + 4})`;
      c.fillStyle = color;
      c.fillRect(start, y, end - start, Math.min(12, -y));
      line(c, "#c9b99a38", [
        [start + 1, y + 0.8],
        [end - 2, y + 0.8],
      ]);
      for (let i = 0; i < 9; i++) {
        c.fillStyle = i % 3 ? "#070c0a39" : "#ddd4b72a";
        c.fillRect(
          start + r() * (end - start),
          y + 2 + r() * 8,
          1 + r() * 4,
          1,
        );
      }
      x += width;
    }
  }
  for (let x = 6; x < len; x += 90) {
    polygon(c, "#3b3c3399", [
      [x - 5, 0],
      [x - 5, -height],
      [x + 3, -height],
      [x + 4, 0],
    ]);
    line(c, "#aba39060", [
      [x - 5, 0],
      [x - 5, -height],
      [x + 3, -height],
    ]);
  }
  c.fillStyle = "#a4987e50";
  c.fillRect(0, -height, len, 2);
}

function timberWall(c: Brush, len: number, height: number, r: () => number) {
  c.fillStyle = "#797162";
  c.fillRect(0, -height, len, height);
  for (let i = 0; i < len * 3; i++) {
    c.fillStyle = i % 4 ? "#383a3330" : "#b5a48836";
    c.fillRect(r() * len, -r() * height, 1 + r() * 6, 1 + r() * 2);
  }
  c.strokeStyle = "#4a3d2f";
  c.lineWidth = 5;
  for (let x = 7; x < len; x += 57) {
    line(
      c,
      "#443d30",
      [
        [x, 0],
        [x, -height],
      ],
      6,
    );
    line(c, "#a08c6577", [
      [x - 2, -height],
      [x - 2, 0],
    ]);
    if (x + 56 < len)
      line(
        c,
        "#544838",
        [
          [x, -height + 4],
          [x + 56, -54],
        ],
        4,
      );
  }
  c.fillStyle = "#443d31";
  c.fillRect(0, -55, len, 5);
  c.fillRect(0, -height, len, 5);
  c.fillStyle = "#453d30";
  c.fillRect(0, -14, len, 14);
}

export function drawBackdrop(c: Brush, id: SpaceId) {
  const s = SPACES[id],
    w = s.width,
    h = s.height;
  const exterior = id === "town_square" || id === "churchyard";
  const home = id === "ogdens" || id === "pepins";
  const wood = home || id === "receiving_bay" || id === "lift_shaft";
  const seed = Array.from(id).reduce((v, k) => v + k.charCodeAt(0) * 73, 120);
  const r = grains(seed);
  const sc = (x: number, y: number): Pt => {
    const p = tileToScreen({ x, y }, id);
    return [p.x, p.y];
  };
  const [back, right, front, left] = [
    sc(-0.5, -0.5),
    sc(w - 0.5, -0.5),
    sc(w - 0.5, h - 0.5),
    sc(-0.5, h - 0.5),
  ];
  c.fillStyle = "#131514";
  c.fillRect(0, 0, WIDTH, HEIGHT);
  glow(c, 470, 278, 410, home ? "#393329" : "#303630", "#17191700");
  polygon(c, "#302e26", [
    left,
    front,
    [front[0], front[1] + 14],
    [left[0], left[1] + 14],
  ]);
  polygon(c, "#202420", [
    front,
    right,
    [right[0], right[1] + 14],
    [front[0], front[1] + 14],
  ]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      c.save();
      c.translate(...sc(x, y));
      const z = Math.floor(
        40 + r() * 14 + 8 * Math.cos(x * 0.6) * Math.sin(y * 0.5),
      );
      diamond(c, 32, 16, wood ? "#302a23" : "#292c28");
      const color = wood
        ? `rgb(${z + 26},${z + 12},${z - 1})`
        : `rgb(${z + 11},${z + 12},${z + 7})`;
      diamond(c, 31, 15, color);
      if (wood) {
        for (let n = 1; n < 4; n++) {
          const offset = n * 8;
          line(c, "#25201b75", [
            [offset, offset / 2 - 16],
            [offset - 32, offset / 2],
          ]);
          line(c, "#a48c6d46", [
            [offset, offset / 2 - 15],
            [offset - 32, offset / 2 + 1],
          ]);
        }
      } else {
        line(c, "#cbbfa850", [
          [-29, 0],
          [-1, -14],
          [12, -8],
        ]);
        if (r() > 0.56)
          line(c, "#20241f72", [
            [-16, -6],
            [-9, -3],
            [-5, -5],
            [1, -1],
            [8, -1],
          ]);
      }
      for (let i = 0; i < 19; i++) {
        const u = r() - 0.5,
          v = r() - 0.5;
        c.fillStyle = i % 3 ? "#171c1729" : "#dbd0b137";
        c.fillRect((u - v) * 29, (u + v) * 14, wood ? 6 : 2, 1);
      }
      c.restore();
    }

  const wallHeight = exterior ? 30 : home ? 98 : 110;
  for (const side of [0, 1]) {
    c.save();
    const start = side ? back : left;
    const len = (side ? w : h) * 32;
    c.transform(1, side ? 0.5 : -0.5, 0, 1, start[0], start[1]);
    if (home) timberWall(c, len, wallHeight, r);
    else masonry(c, len, wallHeight, side, wood, r);
    if (home && side) {
      windowLight(c, len * 0.65);
    }
    if (id === "chapel" && side) {
      windowLight(c, len * 0.63);
      windowLight(c, len * 0.79);
    }
    if (id === "town_square") {
      // A village silhouette behind the walkable street.
      for (let off = 35; off < len - 20; off += 92) {
        const tall = 38 + r() * 36;
        c.fillStyle = side ? "#504b3d" : "#645846";
        c.fillRect(off - 27, -tall - 27, 54, tall);
        polygon(c, "#32362f", [
          [off - 34, -tall - 28],
          [off, -tall - 56],
          [off + 33, -tall - 28],
        ]);
        c.fillStyle = "#a9936690";
        c.fillRect(off - 13, -tall - 13, 7, 10);
        c.fillRect(off + 8, -tall - 13, 7, 10);
      }
    }
    if (id === "churchyard") {
      for (let off = 18; off < len; off += 39) {
        c.fillStyle = "#40463b";
        c.fillRect(off, -64, 3, 35);
        c.fillRect(off - 5, -57, 13, 3);
      }
    }
    c.restore();
  }
  if (id === "public_stair" || id === "maintenance_stair") {
    // A worn run of low steps recedes from the broad landing at the screen.
    // Each nosing follows its actual floor projection for stable foot placement.
    const steps = id === "public_stair" ? 12 : 16;
    for (let n = 0; n < steps; n++) {
      const y = n * 0.43 - 0.36,
        z = (steps - n) * 1.2;
      let a = sc(-0.46, y),
        b = sc(w - 0.58, y),
        d = sc(-0.46, y + 0.43),
        e = sc(w - 0.58, y + 0.43);
      a = [a[0], a[1] - z];
      b = [b[0], b[1] - z];
      d = [d[0], d[1] - z];
      e = [e[0], e[1] - z];
      const v = 55 + Math.round(n * 0.9);
      polygon(c, `rgb(${v + 11},${v + 10},${v + 3})`, [a, b, e, d]);
      polygon(c, "#34372e", [d, e, [e[0], e[1] + 5], [d[0], d[1] + 5]]);
      line(c, "#c9be9b77", [d, e]);
      for (let k = 0; k < 23; k++) {
        const f = r();
        c.fillStyle = "#dbcc9e32";
        c.fillRect(
          d[0] + (e[0] - d[0]) * f + r() * 8,
          d[1] + (e[1] - d[1]) * f - r() * 3,
          2 + r() * 4,
          1,
        );
      }
    }
  }
  if (id === "lift_shaft") {
    const t = sc(2, 2),
      x = t[0],
      y = t[1];
    polygon(c, "#212722", [
      [x - 136, y],
      [x, y - 70],
      [x + 136, y],
      [x, y + 70],
    ]);
    polygon(c, "#4a4030", [
      [x - 100, y],
      [x, y + 50],
      [x, y + 61],
      [x - 100, y + 10],
    ]);
    polygon(c, "#594b35", [
      [x, y + 50],
      [x + 100, y],
      [x + 100, y + 10],
      [x, y + 61],
    ]);
    polygon(c, "#917753", [
      [x - 100, y],
      [x, y - 50],
      [x + 100, y],
      [x, y + 50],
    ]);
    for (let n = -86; n < 95; n += 12) {
      const h = 50 - Math.abs(n) * 0.5;
      line(
        c,
        "#514534",
        [
          [x + n, y - h],
          [x + n, y + h],
        ],
        2,
      );
    }
    for (const dx of [-86, 86]) {
      polygon(c, "#413b2e", [
        [x + dx - 5, y - 103],
        [x + dx + 3, y - 106],
        [x + dx + 3, y - 2],
        [x + dx - 5, y + 2],
      ]);
      line(
        c,
        "#a18862",
        [
          [x + dx - 5, y - 103],
          [x + dx - 5, y + 2],
        ],
        2,
      );
    }
    line(
      c,
      "#64553c",
      [
        [x - 86, y - 55],
        [x, y - 98],
        [x + 86, y - 55],
      ],
      5,
    );
    polygon(c, "#d6c5a253", [
      [x - 83, y - 4],
      [x - 65, y - 14],
      [x + 34, y + 32],
      [x + 14, y + 42],
    ]);
  }
  if (id === "chapel_landing") {
    const door = s.objects.find((o) => o.id === "chapel_door");
    if (door) {
      const [x, y] = sc(door.tile.x, door.tile.y);
      polygon(c, "#b38a514d", [
        [x - 19, y],
        [x - 10, y - 4],
        [x + 121, y + 40],
        [x + 104, y + 45],
      ]);
      glow(c, x, y - 34, 105, "#ae813874", "#97703500");
    }
  }
  if (id === "ogdens") {
    glow(c, left[0] + h * 8, left[1] - 37, 150, "#df954534", "#a45b3600");
  }
}
