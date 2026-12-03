import { doorway, glow, line, pointed, polygon } from "./stonework";
type Brush = CanvasRenderingContext2D;
type Pt = [number, number];

export interface RouteFlags {
  streetBar?: boolean;
  runnerClear?: boolean;
  scrollCarried?: boolean;
  chapelOpen?: boolean;
  cradleHere?: boolean;
  chip?: boolean;
}
export interface CueStrength {
  door: number;
  stair: number;
}
export type Actor = "pepin" | "ansel" | "berta" | "skeleton" | "ogden";

function oval(
  c: Brush,
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  c.fill();
}
function board(
  c: Brush,
  x: number,
  y: number,
  width: number,
  depth: number,
  height: number,
  top: string,
  near: string,
  far: string,
) {
  const p: Pt[] = [
    [x - width, y],
    [x - width + depth, y - depth / 2],
    [x + width, y],
    [x + width - depth, y + depth / 2],
  ];
  polygon(c, near, [
    [x - width, y],
    [x + width - depth, y + depth / 2],
    [x + width - depth, y + depth / 2 + height],
    [x - width, y + height],
  ]);
  polygon(c, far, [
    [x + width - depth, y + depth / 2],
    [x + width, y],
    [x + width, y + height],
    [x + width - depth, y + depth / 2 + height],
  ]);
  polygon(c, top, p);
  line(c, "#d8bc923d", p);
}
function seat(c: Brush, x: number, y: number, back: boolean) {
  if (back) {
    polygon(c, "#493a2d", [
      [x - 12, y - 41],
      [x + 3, y - 46],
      [x + 4, y - 20],
      [x - 10, y - 16],
    ]);
    line(c, "#ad8964", [
      [x - 12, y - 41],
      [x + 3, y - 46],
      [x + 3, y - 41],
    ]);
  }
  for (const dx of [-11, 7, 11])
    line(
      c,
      "#504131",
      [
        [x + dx, y - 14],
        [x + dx + (dx < 0 ? -1 : 1), y + 1],
      ],
      3,
    );
  board(c, x, y - 17, 14, 14, 3, "#937454", "#65503b", "#493a2c");
}
function mug(c: Brush, x: number, y: number, marked: boolean) {
  c.strokeStyle = "#958876";
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(x + 5, y - 5, 2.5, 3, 0, 0, 7);
  c.stroke();
  polygon(c, "#8c8170", [
    [x - 4, y - 10],
    [x + 4, y - 10],
    [x + 3, y],
    [x - 3, y],
  ]);
  oval(c, x, y - 10, 4.2, 1.4, "#c1b29a");
  oval(c, x, y - 10, 3, 1, "#443a30");
  if (marked) {
    c.fillStyle = "#d7c7a9";
    c.fillRect(x + 4, y - 7, 2, 4);
  }
}
function table(c: Brush, letter: boolean, chalk = false) {
  for (const dx of [-29, 6, 29])
    line(
      c,
      "#56432e",
      [
        [dx, -29],
        [dx, 0],
      ],
      4,
    );
  board(c, 0, -30, 32, 20, 4, "#8d7351", "#6a513a", "#4c3f30");
  line(c, "#4e412d", [
    [-22, -33],
    [8, -23],
  ]);
  if (letter) {
    polygon(c, "#ded1b5", [
      [-19, -32],
      [-8, -37],
      [2, -33],
      [-9, -28],
    ]);
    oval(c, -13, -32, 3.5, 1.5, "#ac9574");
    oval(c, -13, -32, 2.5, 0.9, "#dfd0b1");
    mug(c, 18, -29, false);
  } else mug(c, 0, -30, chalk);
}
function chain(c: Brush, x: number, y: number, len: number, sway: number) {
  for (let i = 0; i < len; i += 7) {
    const at = x + Math.sin((Math.PI * i) / len) * sway;
    c.beginPath();
    c.ellipse(at, y + i, i % 2 ? 1.5 : 2.4, 3.6, 0.1, 0, 7);
    c.strokeStyle = i % 2 ? "#787a6e" : "#949386";
    c.lineWidth = 1.2;
    c.stroke();
  }
}
function screen(c: Brush) {
  c.save();
  c.transform(1, 0.5, 0, 1, 0, 0);
  for (const [a, b, height] of [
    [-42, -11, 43],
    [11, 46, 49],
  ] as const) {
    c.fillStyle = "#635f50";
    c.fillRect(a, -height, b - a, height);
    polygon(c, "#44463c", [
      [b, -height],
      [b + 6, -height - 4],
      [b + 6, -3],
      [b, 0],
    ]);
    line(
      c,
      "#a49d89",
      [
        [a, -height],
        [b, -height],
        [b + 6, -height - 4],
      ],
      2,
    );
    const mid = (a + b) / 2;
    pointed(c, mid, -11, b - a - 8, height - 15, "#353a31");
    for (const [ox, oy] of [
      [-4, 0],
      [4, 0],
      [0, -6],
    ])
      oval(c, mid + ox, -26 + oy, 4.5, 4.5, "#252a24");
    line(c, "#7c7664", [
      [a, -9],
      [b, -9],
    ]);
  }
  polygon(c, "#252923", [
    [-18, -31],
    [-14, -36],
    [-10, -34],
    [-11, -27],
    [-17, -27],
  ]);
  polygon(c, "#b5a78b", [
    [-9, -37],
    [-5, -39],
    [1, -34],
    [-3, -23],
    [-5, -10],
    [-9, -14],
    [-7, -30],
  ]);
  c.restore();
}
function stair(c: Brush) {
  // A vaulted stair reads in profile beside the level, open lift pit.
  c.save();
  c.transform(1, 0.28, 0, 1, 10, -18);
  pointed(c, 0, 0, 63, 66, "#494b3f");
  pointed(c, 0, -1, 56, 61, "#817d69");
  pointed(c, 0, 0, 49, 55, "#353b32");
  pointed(c, 0, 0, 43, 50, "#171c19");
  line(c, "#898473", [
    [-27, -16],
    [-24, -17],
  ]);
  line(c, "#33382d", [
    [-26, -36],
    [-20, -34],
  ]);
  line(c, "#33382d", [
    [13, -50],
    [10, -46],
  ]);
  c.restore();
  // The nosings make six broad stripes. The inner stones are swallowed by the turn.
  for (let n = 0; n < 6; n++) {
    const x = 7 - n * 4,
      y = -20 + n * 5,
      bright = 43 + n * 6;
    polygon(c, `rgb(${bright + 9},${bright + 9},${bright + 3})`, [
      [x - 23, y - 6],
      [x + 23, y + 7],
      [x + 18, y + 10],
      [x - 28, y - 3],
    ]);
    polygon(c, "#34392f", [
      [x - 28, y - 3],
      [x + 18, y + 10],
      [x + 18, y + 13],
      [x - 28, y],
    ]);
    line(c, "#aaa39099", [
      [x - 28, y - 3],
      [x + 18, y + 10],
    ]);
  }
  polygon(c, "#56594a", [
    [25, -17],
    [36, -24],
    [35, -5],
    [10, 23],
    [6, 21],
  ]);
  line(
    c,
    "#ada585",
    [
      [36, -24],
      [33, -6],
      [7, 21],
    ],
    2,
  );
}

function hoist(c: Brush, taut: boolean) {
  polygon(c, "#5c4f3b", [
    [8, -71],
    [15, -76],
    [16, 1],
    [10, 4],
  ]);
  polygon(c, "#806d50", [
    [8, -71],
    [10, 4],
    [5, 1],
    [3, -74],
  ]);
  polygon(c, "#836e51", [
    [-16, -86],
    [-9, -90],
    [19, -76],
    [12, -72],
  ]);
  polygon(c, "#554733", [
    [-16, -86],
    [12, -72],
    [12, -66],
    [-16, -79],
  ]);
  line(
    c,
    "#988566",
    [
      [7, -58],
      [-8, -76],
    ],
    3,
  );
  chain(c, -11, -77, 72, taut ? 0 : 4);
  chain(c, -8, -78, 70, taut ? 0 : 6);
}
function portalDoor(c: Brush, opened: boolean, cloth: number) {
  c.save();
  c.transform(1, -0.34, 0, 1, 0, 0);
  if (opened) {
    pointed(c, 0, 0, 62, 94, "#8b8371");
    pointed(c, 0, 0, 51, 84, "#1c211f");
  } else doorway(c, 0);
  polygon(c, "#dad0b9", [
    [12, -37],
    [18, -37],
    [16 + cloth * 6, -27],
    [13 + cloth * 7, -18],
    [10 + cloth * 5, -21],
  ]);
  c.restore();
}
function shaftMouth(c: Brush, car: boolean) {
  polygon(c, "#8c897b", [
    [-50, 0],
    [-3, -25],
    [48, 0],
    [1, 25],
  ]);
  polygon(c, "#141916", [
    [-45, 0],
    [-3, -21],
    [43, 0],
    [1, 21],
  ]);
  if (car) {
    board(c, 0, 0, 41, 38, 3, "#725f47", "#4d4332", "#494438");
    for (let x = -23; x < 25; x += 9)
      line(c, "#514331", [
        [x, -16 + Math.abs(x) * 0.4],
        [x + 19, -6 + Math.abs(x) * 0.4],
      ]);
  }
  line(c, "#a7a495", [
    [-50, 0],
    [-3, -25],
    [48, 0],
  ]);
}
function jar(c: Brush, x: number, y: number, tipped: boolean) {
  c.save();
  c.translate(x, y);
  if (tipped) c.rotate(-0.9);
  c.fillStyle = "#996b50";
  c.beginPath();
  c.moveTo(-5, -19);
  c.bezierCurveTo(-5, -12, -15, -11, -10, -3);
  c.bezierCurveTo(-8, 3, 7, 5, 10, -3);
  c.bezierCurveTo(14, -10, 6, -12, 5, -19);
  c.closePath();
  c.fill();
  line(c, "#ba9471", [
    [-5, -16],
    [-7, -11],
    [-8, -6],
  ]);
  oval(c, 0, -19, 6, 2, "#bb9270");
  oval(c, 0, -19, 4, 1.2, "#40362b");
  c.restore();
}

export function actor(c: Brush, kind: Actor, pose = "stand") {
  if (kind === "skeleton") {
    const bone = "#a49a7a";
    oval(c, 0, 0, 14, 5, "#151a1455");
    for (const x of [-5, 4]) {
      line(
        c,
        bone,
        [
          [x, -35],
          [x + 4, -20],
          [x - 1, -3],
          [x - 6, 0],
        ],
        3,
      );
    }
    line(
      c,
      bone,
      [
        [0, -58],
        [0, -36],
      ],
      3,
    );
    for (let n = 0; n < 6; n++)
      line(
        c,
        bone,
        [
          [-8 + n * 0.4, -55 + n * 3],
          [0, -53 + n * 3],
          [8 - n * 0.4, -55 + n * 3],
        ],
        2,
      );
    line(
      c,
      bone,
      [
        [-12, -48],
        [-18, -33],
        [-24, -37],
      ],
      3,
    );
    line(
      c,
      bone,
      [
        [12, -49],
        [14, -32],
        [20, -38],
      ],
      3,
    );
    oval(c, 0, -64, 7, 8, bone);
    c.fillStyle = "#333530";
    c.fillRect(-5, -65, 3, 2);
    c.fillRect(1, -65, 3, 2);
    polygon(c, "#9a846d", [
      [3, -57],
      [8, -58],
      [8, -42],
      [17, -26],
      [11, -24],
      [4, -44],
    ]);
    return;
  }
  const seated = kind === "berta";
  const dy = seated ? 17 : 0;
  const shirt =
    kind === "pepin"
      ? "#938372"
      : kind === "ansel"
        ? "#a19678"
        : seated
          ? "#70695b"
          : "#7c6854";
  const hair = kind === "pepin" ? "#a69d87" : seated ? "#aea48d" : "#524635";
  const coat = kind === "pepin" ? "#635d51" : seated ? "#4b493d" : "#655b48";
  oval(c, 0, 1, 16, 5, "#171b1688");
  c.save();
  c.translate(0, dy);
  if (!seated) {
    for (const x of [-6, 5]) {
      polygon(c, "#4c4b3f", [
        [x - 3, -32],
        [x + 4, -32],
        [x + 3, -6],
        [x - 2, -3],
      ]);
      line(
        c,
        "#37372f",
        [
          [x, -7],
          [x - 4, -2],
          [x - 8, -2],
        ],
        4,
      );
    }
  }
  polygon(c, coat, [
    [-9, -58],
    [-2, -60],
    [9, -58],
    [12, -28],
    [8, -18],
    [-11, -21],
  ]);
  polygon(c, shirt, [
    [-9, -57],
    [-3, -60],
    [3, -58],
    [0, -28],
    [-10, -29],
  ]);
  polygon(c, "#393b32", [
    [-9, -34],
    [10, -37],
    [11, -33],
    [-9, -31],
  ]);
  line(
    c,
    shirt,
    [
      [6, -54],
      [13, -43],
      [pose === "reach" ? 27 : 7, pose === "reach" ? -44 : -37],
    ],
    6,
  );
  line(
    c,
    "#c1a787",
    [
      [pose === "reach" ? 25 : 7, pose === "reach" ? -44 : -37],
      [pose === "reach" ? 32 : 4, pose === "reach" ? -44 : -35],
    ],
    4,
  );
  polygon(c, "#ac9779", [
    [-7, -69],
    [1, -72],
    [6, -68],
    [5, -60],
    [-2, -58],
    [-7, -63],
  ]);
  polygon(c, hair, [
    [-7, -66],
    [-9, -71],
    [-5, -76],
    [3, -78],
    [9, -73],
    [8, -65],
    [4, -62],
    [1, -69],
    [-4, -70],
  ]);
  c.fillStyle = "#4a4236";
  c.fillRect(-6, -66, 2, 1);
  if (seated) {
    polygon(c, "#5d5848", [
      [-11, -28],
      [8, -29],
      [17, -22],
      [18, -17],
      [-6, -18],
      [-12, -21],
    ]);
    line(
      c,
      "#646151",
      [
        [8, -21],
        [20, -18],
        [30, -16],
      ],
      7,
    );
    line(
      c,
      "#bbb29b",
      [
        [8, -18],
        [21, -16],
        [32, -14],
      ],
      3,
    );
    for (const x of [15, 24])
      line(
        c,
        "#d1c5a7",
        [
          [x, -21],
          [x - 1, -13],
        ],
        3,
      );
    line(
      c,
      "#443f33",
      [
        [29, -17],
        [35, -14],
      ],
      4,
    );
  }
  c.restore();
}

export function objectHeight(id: string, kind: string) {
  if (["chapel_door", "street_bar", "gate"].includes(id)) return 98;
  if (["pepin", "ansel", "berta", "ogden"].includes(id)) return 78;
  if (
    ["clock", "slate", "shelf", "screen_gap", "latch"].includes(id) ||
    id.startsWith("chain")
  )
    return 64;
  if (["stair_top", "cradle", "sill", "sill_catch", "rubble"].includes(id))
    return 19;
  return kind === "door" ? 88 : 39;
}

export function paintObject(
  c: Brush,
  id: string,
  kind: string,
  flags: RouteFlags,
  cues: CueStrength,
  stage?: string | null,
) {
  if (["pepin", "ansel", "berta", "ogden"].includes(id)) {
    actor(c, id as Actor);
    return;
  }
  if (id === "chapel_door" || id === "street_bar" || id === "street_door") {
    portalDoor(
      c,
      id === "chapel_door" ? !!flags.chapelOpen : !!flags.streetBar,
      id === "chapel_door" ? cues.door : 0,
    );
    return;
  }
  if (id.startsWith("chain")) {
    hoist(c, !!flags.cradleHere);
    return;
  }
  switch (id) {
    case "stool":
      seat(c, 0, 0, false);
      return;
    case "worktable":
      board(c, 0, -29, 24, 18, 5, "#887355", "#66553b", "#503f2e");
      line(
        c,
        "#5e4d37",
        [
          [-17, -26],
          [-18, 0],
        ],
        4,
      );
      line(
        c,
        "#584831",
        [
          [17, -26],
          [18, -2],
        ],
        4,
      );
      mug(c, 10, -28, false);
      return;
    case "garda_book":
      board(c, 0, -17, 17, 14, 14, "#76664f", "#5a4a37", "#473b2f");
      board(c, 0, -20, 11, 8, 2, "#947d5e", "#cec1a0", "#71644c");
      return;
    case "hearth":
      pointed(c, 0, 0, 49, 56, "#615749");
      pointed(c, 0, -2, 37, 44, "#2e2822");
      glow(c, 0, -9, 24, "#cf8c4980", "#ba813100");
      polygon(c, "#d99952", [
        [-10, -5],
        [-11, -18],
        [-4, -14],
        [2, -28],
        [4, -14],
        [10, -19],
        [9, -5],
      ]);
      return;
    case "whistle":
      board(c, 0, -14, 14, 9, 10, "#826d50", "#655039", "#4d3e2e");
      line(
        c,
        "#a6ab9d",
        [
          [-5, -17],
          [7, -12],
        ],
        3,
      );
      return;
    case "well":
      oval(c, 0, 0, 23, 11, "#66695d");
      c.fillStyle = "#636759";
      c.fillRect(-23, -19, 46, 18);
      oval(c, 0, -19, 23, 11, "#8d8d7a");
      oval(c, 0, -19, 17, 8, "#242c29");
      for (const dx of [-22, 22])
        line(
          c,
          "#514535",
          [
            [dx, -18],
            [dx, -53],
          ],
          4,
        );
      line(
        c,
        "#877458",
        [
          [-25, -53],
          [25, -53],
        ],
        5,
      );
      line(c, "#8c7c5a", [
        [0, -50],
        [0, -21],
      ]);
      return;
    case "signpost":
      line(
        c,
        "#61523d",
        [
          [0, 0],
          [0, -52],
        ],
        5,
      );
      polygon(c, "#937e61", [
        [-17, -50],
        [16, -51],
        [21, -47],
        [17, -43],
        [-17, -42],
      ]);
      return;
    case "cart":
      board(c, 0, -14, 31, 19, 11, "#675842", "#5a4c38", "#443b2e");
      for (const dx of [-13, 16]) {
        oval(c, dx, -4, 7, 8, "#463f33");
        oval(c, dx, -4, 4, 5, "#756653");
      }
      for (const dx of [4, 11])
        line(
          c,
          "#8b7859",
          [
            [13, -14],
            [27 + dx, -5],
          ],
          3,
        );
      return;
    case "gate":
    case "yard_gate":
      for (let x = -31; x <= 31; x += 10) {
        line(
          c,
          "#5e6054",
          [
            [x, 0],
            [x, -64],
          ],
          3,
        );
        polygon(c, "#797c6b", [
          [x - 3, -60],
          [x, -67],
          [x + 3, -60],
        ]);
      }
      line(
        c,
        "#5a5a4d",
        [
          [-34, -45],
          [30, -45],
        ],
        4,
      );
      line(
        c,
        "#4f5147",
        [
          [-34, -11],
          [30, -11],
        ],
        4,
      );
      return;
    case "marker":
      pointed(c, 0, 0, 23, 33, "#777b6b");
      line(c, "#434b40", [
        [-5, -17],
        [5, -17],
      ]);
      line(c, "#434b40", [
        [0, -23],
        [0, -10],
      ]);
      return;
    case "shirt":
      board(c, 0, -6, 17, 13, 5, "#a69e87", "#857e6e", "#746e60");
      line(c, "#c2b79a", [
        [-10, -8],
        [1, -2],
        [10, -6],
      ]);
      return;
    case "guide":
      chain(c, 0, -82, 83, 0);
      line(
        c,
        "#867d65",
        [
          [6, -79],
          [6, 2],
        ],
        7,
      );
      return;
    case "platform":
      if (stage === "F5") return;
      board(c, 0, -3, 43, 38, 6, "#7c6c53", "#5a4d38", "#463f33");
      return;
    case "recess":
      pointed(c, 0, 0, 36, 44, "#4a4c40");
      pointed(c, 0, -3, 28, 36, "#1a211d");
      return;
    case "oil_crescent":
      c.strokeStyle = "#272a20";
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(0, -1, 14, 6, 0.2, 1, 5);
      c.stroke();
      return;
    case "shafts":
      for (const dx of [-9, 5])
        line(
          c,
          "#7e7055",
          [
            [dx + 14, -13],
            [dx, -3],
            [dx - 14, 0],
          ],
          4,
        );
      return;
    case "shelf":
      board(c, 0, -32, 25, 17, 5, "#897052", "#584933", "#493f32");
      if (!flags.scrollCarried) {
        polygon(c, "#beb096", [
          [-12, -39],
          [-7, -42],
          [10, -35],
          [8, -29],
          [-10, -34],
        ]);
        oval(c, 8, -32, 3, 4, "#a99a7c");
      }
      return;
    case "letter":
      table(c, true);
      return;
    case "mug_berta":
      table(c, false, stage === "F6");
      return;
    case "chair_fire":
      seat(c, 0, 0, true);
      return;
    case "slate":
      polygon(c, "#78634a", [
        [-20, -52],
        [20, -58],
        [20, -13],
        [-20, -8],
      ]);
      polygon(c, "#373a34", [
        [-17, -50],
        [17, -55],
        [17, -16],
        [-17, -11],
      ]);
      for (let j = 0; j < 5; j++)
        line(
          c,
          stage === "F6" && (j === 1 || j === 3) ? "#77776a" : "#c0b59c",
          [
            [-12, -42 + j * 6],
            [-6, -43 + j * 6],
            [-4, -42 + j * 6],
            [3, -44 + j * 6],
            [9, -44 + j * 6],
          ],
          1,
        );
      line(
        c,
        "#544a38",
        [
          [-14, -9],
          [-16, 1],
        ],
        4,
      );
      line(
        c,
        "#483e30",
        [
          [13, -12],
          [13, -2],
        ],
        4,
      );
      return;
    case "clock":
      polygon(c, "#65543d", [
        [-9, -64],
        [0, -71],
        [10, -64],
        [8, -37],
        [5, -18],
        [-6, -18],
        [-7, -37],
      ]);
      oval(c, 0, -54, 7, 8, "#b1a78d");
      line(c, "#474235", [
        [0, -61],
        [0, -54],
        [4, -53],
      ]);
      line(c, "#b08c52", [
        [0, -45],
        [-1, -27],
      ]);
      oval(c, -1, -26, 3, 3, "#b59a6c");
      return;
    case "sickbed":
      board(c, 0, -16, 33, 22, 11, "#8f816d", "#5e5344", "#524a3b");
      polygon(c, "#9f947e", [
        [-24, -18],
        [-11, -24],
        [18, -10],
        [7, -5],
      ]);
      oval(c, 11, -22, 9, 4, "#b9af94");
      return;
    case "screen_gap":
      screen(c);
      return;
    case "stair_top":
      stair(c);
      if (cues.stair > 0) {
        c.globalAlpha = cues.stair;
        for (let i = 0; i < 14; i++) {
          const t = (1 - cues.stair) * 12;
          c.fillStyle = "#c1b197";
          c.fillRect(((i * 11) % 26) - 9, ((i * 7) % 13) - 13 + t, 1.5, 1.5);
        }
        c.globalAlpha = 1;
      }
      return;
    case "sill":
      board(c, 0, -3, 25, 7, 4, "#99988b", "#697063", "#575c52");
      return;
    case "sill_catch":
      board(c, 0, -4, 10, 9, 3, "#8d8b79", "#6c6c60", "#53584e");
      return;
    case "latch":
      portalDoor(c, false, cues.door);
      return;
    case "rubble":
      for (const [x, y] of [
        [-8, 0],
        [3, 3],
        [8, -5],
      ])
        board(c, x, y - 3, 5, 4, 3, "#929184", "#696b60", "#595c51");
      return;
    case "jar":
      jar(c, 0, 0, !flags.runnerClear);
      return;
    case "cradle":
      shaftMouth(c, !!flags.cradleHere || stage === "F5");
      if (flags.cradleHere && flags.chip) {
        polygon(c, "#c0b59c", [
          [6, -3],
          [10, -4],
          [12, -2],
          [9, 0],
        ]);
      }
      return;
    case "basin":
      oval(c, 0, -2, 16, 6, "#3f443e");
      oval(c, 0, -5, 17, 7, "#a79d89");
      oval(c, 0, -5, 14, 5, "#63736e");
      return;
    case "splint":
      line(
        c,
        "#ada994",
        [
          [-9, -1],
          [13, -13],
        ],
        5,
      );
      line(
        c,
        "#d2c6ad",
        [
          [3, -12],
          [5, -5],
        ],
        3,
      );
      return;
  }
  if (kind === "wood" || kind === "furniture") {
    seat(c, 0, 0, true);
    return;
  }
  if (kind === "stair") {
    stair(c);
    return;
  }
  if (kind === "door") {
    portalDoor(c, false, 0);
    return;
  }
  board(c, 0, -12, 15, 12, 12, "#887e68", "#625d50", "#484b42");
}

export function drawExitMark(c: Brush, active: boolean) {
  polygon(c, active ? "#c5b28a26" : "#b3a68716", [
    [-22, 0],
    [0, -11],
    [22, 0],
    [0, 11],
  ]);
  line(
    c,
    active ? "#e5cd96" : "#b2a17b",
    [
      [-12, 3],
      [0, -3],
      [12, 3],
    ],
    active ? 2.5 : 2,
  );
}
export { seat, mug, stair };
