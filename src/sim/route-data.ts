/** Physical layout of the greybox. See execution/04-route-and-spaces.md. */
export interface Tile {
  readonly x: number;
  readonly y: number;
}

export type SpaceId =
  | "test_room"
  | "ogdens"
  | "pepins"
  | "town_square"
  | "churchyard"
  | "receiving_bay"
  | "public_stair"
  | "chapel_landing"
  | "chapel"
  | "dry_alcove"
  | "maintenance_stair"
  | "oil_cellar"
  | "lift_shaft"
  | "gate_memory";
export type FrameId = "F1" | "F2" | "F3" | "F4" | "F5" | "F6";
export type Mover = "healthy" | "splinted" | "skeleton" | "listener";
export interface WorldObject {
  id: string;
  label: string;
  kind: string;
  tile: Tile;
  approach: Tile;
  inspect: string;
  verbs: string[];
  /** Temporary greybox inspection copy for the narrative pass. */
  temp: boolean;
}
export interface Exit {
  id: string;
  to: SpaceId;
  tile: Tile;
  arrival: Tile;
  label: string;
  kind: "door" | "walk" | "stair" | "squeeze" | "lift";
  allow: Mover[];
  sound: string;
}
export interface Space {
  id: SpaceId;
  label: string;
  level: "town" | "street" | "chapel" | "cellar" | "shaft" | "memory";
  width: number;
  height: number;
  spawn: Tile;
  objects: WorldObject[];
  exits: Exit[];
}
export const tile = (x: number, y: number): Tile => ({ x, y });
type XY = [number, number];
function fixture(
  id: string,
  label: string,
  kind: string,
  at: XY,
  approach: XY,
  inspect: string,
  ...actions: string[]
): WorldObject {
  return {
    id,
    label,
    kind,
    tile: tile(...at),
    approach: tile(...approach),
    inspect,
    verbs: ["inspect", ...actions],
    temp: true,
  };
}
function space(
  id: SpaceId,
  label: string,
  level: Space["level"],
  width: number,
  height: number,
  spawn: XY,
  objects: WorldObject[],
): Space {
  return {
    id,
    label,
    level,
    width,
    height,
    spawn: tile(...spawn),
    objects,
    exits: [],
  };
}

export const ROOM_SOURCE = "execution/01-roadmap.md";
export const ROOM_WIDTH = 8;
export const ROOM_HEIGHT = 8;
export const PILLAR = tile(4, 3);
export const START = tile(2, 5);
export const SPACES: Record<SpaceId, Space> = {
  test_room: space(
    "test_room",
    "Under the Cathedral",
    "chapel",
    ROOM_WIDTH,
    ROOM_HEIGHT,
    [START.x, START.y],
    [
      fixture(
        "pillar",
        "Stone pillar",
        "stone",
        [PILLAR.x, PILLAR.y],
        [4, 4],
        "A chipped corner at shoulder height.",
      ),
    ],
  ),
  ogdens: space(
    "ogdens",
    "Ogden’s tavern",
    "town",
    12,
    10,
    [7, 7],
    [
      fixture(
        "slate",
        "Supper slate",
        "stone",
        [4, 1],
        [4, 2],
        "Chalk sits in the grooves left by supper prices.",
      ),
      fixture(
        "clock",
        "Tavern clock",
        "iron",
        [6, 1],
        [6, 2],
        "The hand pauses, then catches up.",
      ),
      fixture(
        "chair_fire",
        "Fireside chair",
        "furniture",
        [5, 3],
        [5, 4],
        "The hearth throws its long shadow across the table.",
      ),
      fixture(
        "mug_berta",
        "Pewter mug",
        "iron",
        [4, 3],
        [4, 4],
        "Pewter worn smooth around the handle.",
      ),
      fixture(
        "hearth",
        "Hearth",
        "light",
        [0, 4],
        [1, 4],
        "A bed of coals glows under the grate.",
      ),
      fixture(
        "garda_book",
        "Supper book",
        "paper",
        [8, 3],
        [8, 4],
        "Grease darkens the corner of every page.",
      ),
    ],
  ),
  pepins: space(
    "pepins",
    "Pepin’s practice",
    "town",
    8,
    7,
    [5, 5],
    [
      fixture(
        "letter",
        "Folded letter",
        "paper",
        [4, 2],
        [4, 3],
        "A wet ring on the address.",
      ),
      fixture(
        "worktable",
        "Worktable",
        "furniture",
        [5, 2],
        [5, 3],
        "A second cup sits beyond the reach of Pepin’s elbow.",
      ),
      fixture(
        "stool",
        "Empty stool",
        "furniture",
        [3, 2],
        [3, 3],
        "Cool light reaches the empty seat.",
      ),
      fixture(
        "shelf",
        "Scroll shelf",
        "paper",
        [6, 1],
        [6, 2],
        "A rolled scroll rests in the shelf dust.",
        "take",
      ),
      fixture(
        "sickbed",
        "Sickbed",
        "cloth",
        [0, 4],
        [1, 4],
        "A blanket drawn over the sleeper’s head.",
      ),
      fixture(
        "pepin",
        "Pepin",
        "actor",
        [5, 4],
        [4, 4],
        "A damp mark on his cuff.",
      ),
      fixture(
        "whistle",
        "Tin whistle",
        "iron",
        [2, 1],
        [2, 2],
        "A tin whistle lies in the bandage drawer.",
      ),
    ],
  ),
  town_square: space(
    "town_square",
    "Town square",
    "town",
    16,
    12,
    [7, 6],
    [
      fixture(
        "well",
        "Town well",
        "stone",
        [7, 4],
        [7, 5],
        "The bucket has worn a groove in the rim.",
      ),
      fixture(
        "signpost",
        "Churchyard sign",
        "wood",
        [11, 2],
        [11, 3],
        "The fingerboard points uphill.",
      ),
      fixture(
        "cart",
        "Charcoal cart",
        "wood",
        [3, 6],
        [4, 6],
        "Soot has worked into the spokes.",
      ),
    ],
  ),
  churchyard: space(
    "churchyard",
    "Churchyard",
    "street",
    12,
    10,
    [5, 7],
    [
      fixture(
        "yard_gate",
        "Churchyard gate",
        "gate",
        [4, 7],
        [5, 7],
        "Wheel ruts go under the open gate.",
      ),
      fixture(
        "street_door",
        "Street door",
        "door",
        [9, 2],
        [9, 3],
        "The delivery door has a wheel guard at its foot.",
      ),
      fixture(
        "marker",
        "Grave marker",
        "stone",
        [2, 3],
        [3, 3],
        "Rain has darkened the cuts in the stone.",
      ),
    ],
  ),
  receiving_bay: space(
    "receiving_bay",
    "Receiving bay",
    "street",
    6,
    6,
    [3, 3],
    [
      fixture(
        "street_bar",
        "Street bar",
        "iron",
        [1, 2],
        [1, 3],
        "Iron has polished a band across the oak.",
        "use",
      ),
      fixture(
        "chain_street",
        "Street hand chain",
        "chain",
        [4, 1],
        [4, 2],
        "A bright line runs across the inside of each link.",
        "pull",
      ),
      fixture(
        "cradle",
        "Street lift stop",
        "cradle",
        [4, 3],
        [3, 3],
        "The sill is scarred by jars coming off at street level.",
        "board",
      ),
    ],
  ),
  public_stair: space(
    "public_stair",
    "Public stair",
    "chapel",
    4,
    10,
    [2, 2],
    [
      fixture(
        "screen_gap",
        "Broken choir screen",
        "screen",
        [1, 7],
        [2, 7],
        "A black handprint marks a break in the trefoil.",
      ),
      fixture(
        "rubble",
        "Loose pebbles",
        "stone",
        [0, 4],
        [1, 4],
        "Pale chips have gathered on the tread.",
        "take",
      ),
    ],
  ),
  chapel_landing: space(
    "chapel_landing",
    "Chapel landing",
    "chapel",
    10,
    8,
    [4, 4],
    [
      fixture(
        "chapel_door",
        "Chapel door",
        "door",
        [1, 4],
        [1, 5],
        "A strip of linen hangs from the latch.",
        "knock",
      ),
      fixture(
        "stair_top",
        "Maintenance stair",
        "stair",
        [7, 1],
        [7, 2],
        "Grit lies in the turn of the first step.",
        "toss",
      ),
      fixture(
        "screen_gap",
        "Choir screen",
        "screen",
        [1, 6],
        [2, 6],
        "The edge of the broken trefoil is black at hand height.",
      ),
      fixture(
        "sill",
        "Iron sill",
        "iron",
        [7, 4],
        [6, 4],
        "The iron is worn silver where hands have rested.",
        "tap",
      ),
      fixture(
        "sill_catch",
        "Sill catch",
        "iron",
        [8, 3],
        [7, 3],
        "A pale chip rests on a hinged tongue.",
        "use",
      ),
      fixture(
        "chain_chapel",
        "Chapel hand chain",
        "chain",
        [9, 2],
        [8, 2],
        "The slack links hang in a belly.",
        "pull",
      ),
      fixture(
        "cradle",
        "Chapel lift stop",
        "cradle",
        [8, 4],
        [8, 5],
        "The iron half-door ends at an open shaft.",
        "board",
      ),
    ],
  ),
  chapel: space(
    "chapel",
    "Chapel",
    "chapel",
    8,
    8,
    [4, 5],
    [
      fixture(
        "berta",
        "Berta",
        "actor",
        [3, 3],
        [3, 4],
        "Her heel is propped clear of the floor.",
        "join",
        "release",
      ),
      fixture(
        "ansel",
        "Ansel",
        "actor",
        [4, 2],
        [4, 3],
        "Rust from a candlestick marks his thumb.",
      ),
      fixture(
        "splint",
        "Candlestick splint",
        "cloth",
        [2, 3],
        [2, 4],
        "Linen holds two plated candlesticks in place.",
      ),
      fixture(
        "basin",
        "Water basin",
        "water",
        [5, 3],
        [5, 4],
        "Water trembles against the rim.",
      ),
      fixture(
        "latch",
        "Inner latch",
        "cloth",
        [4, 6],
        [5, 6],
        "A strip of bandage covers the iron.",
      ),
    ],
  ),
  dry_alcove: space(
    "dry_alcove",
    "Dry alcove",
    "chapel",
    4,
    4,
    [2, 2],
    [
      fixture(
        "shirt",
        "Folded shirt",
        "cloth",
        [1, 1],
        [1, 2],
        "A folded shirt lies just beyond the drip.",
      ),
      fixture(
        "basin",
        "Drip basin",
        "water",
        [3, 1],
        [2, 1],
        "Falling water dimples the surface.",
      ),
    ],
  ),
  maintenance_stair: space(
    "maintenance_stair",
    "Maintenance stair",
    "chapel",
    3,
    10,
    [1, 2],
    [
      fixture(
        "upper_turn",
        "Upper turn",
        "stair",
        [0, 2],
        [1, 2],
        "Fine grit fans across the tread.",
      ),
      fixture(
        "recess",
        "Unlit recess",
        "stone",
        [2, 3],
        [1, 3],
        "Oil light stops at the lip of the recess.",
      ),
      fixture(
        "lower_turn",
        "Lower turn",
        "stair",
        [2, 7],
        [1, 7],
        "A curved shard has scored the step.",
      ),
    ],
  ),
  oil_cellar: space(
    "oil_cellar",
    "Oil cellar",
    "cellar",
    8,
    8,
    [3, 3],
    [
      fixture(
        "jar",
        "Tipped oil jar",
        "jar",
        [4, 3],
        [4, 4],
        "A curved lip is caught in the cradle’s runner.",
        "use",
      ),
      fixture(
        "chain_cellar",
        "Cellar hand chain",
        "chain",
        [5, 2],
        [5, 3],
        "The links above the runner hang slack.",
        "pull",
      ),
      fixture(
        "cradle",
        "Wooden cradle",
        "cradle",
        [6, 3],
        [6, 4],
        "A narrow band of light crosses the boards.",
        "board",
      ),
      fixture(
        "oil_crescent",
        "Oil crescent",
        "jar",
        [2, 6],
        [2, 5],
        "A greasy ring follows the shape of a jar rim.",
      ),
    ],
  ),
  lift_shaft: space(
    "lift_shaft",
    "Lift shaft",
    "shaft",
    5,
    5,
    [2, 2],
    [
      fixture(
        "guide",
        "Cradle guide",
        "iron",
        [0, 2],
        [1, 2],
        "One edge of the guide has been rubbed clean.",
      ),
      fixture(
        "platform",
        "Platform boards",
        "wood",
        [3, 2],
        [2, 2],
        "Light falls between the worn boards.",
      ),
    ],
  ),
  gate_memory: space(
    "gate_memory",
    "The iron gate",
    "memory",
    7,
    6,
    [3, 4],
    [
      fixture(
        "gate",
        "Iron gate",
        "gate",
        [3, 1],
        [3, 2],
        "A wheel pin lies against the bars.",
      ),
      fixture(
        "shafts",
        "Broken shafts",
        "wood",
        [4, 2],
        [4, 3],
        "Charcoal dust gathers in the broken grain.",
      ),
    ],
  ),
};

type Endpoint = [SpaceId, number, number];
function connect(
  id: string,
  kind: Exit["kind"],
  from: Endpoint,
  to: Endpoint,
  allow: Mover[],
  sound: string,
) {
  const [first, fx, fy] = from;
  const [second, sx, sy] = to;
  const a = tile(fx, fy);
  const b = tile(sx, sy);
  SPACES[first].exits.push({
    id,
    kind,
    to: second,
    tile: a,
    arrival: b,
    allow,
    sound,
    label: SPACES[second].label,
  });
  SPACES[second].exits.push({
    id,
    kind,
    to: first,
    tile: b,
    arrival: a,
    allow,
    sound,
    label: SPACES[first].label,
  });
}
const people: Mover[] = ["healthy", "splinted"];
const all: Mover[] = ["healthy", "splinted", "skeleton", "listener"];
connect(
  "C01",
  "door",
  ["town_square", 1, 8],
  ["ogdens", 9, 8],
  all,
  "from the tavern",
);
connect(
  "C02",
  "door",
  ["town_square", 12, 8],
  ["pepins", 6, 5],
  all,
  "from Pepin’s",
);
connect(
  "C03",
  "walk",
  ["town_square", 12, 2],
  ["churchyard", 5, 8],
  all,
  "from the churchyard",
);
connect(
  "C04",
  "stair",
  ["churchyard", 2, 1],
  ["public_stair", 2, 1],
  ["healthy"],
  "from the stair",
);
connect(
  "C05",
  "door",
  ["churchyard", 9, 3],
  ["receiving_bay", 1, 3],
  people,
  "from the street door",
);
connect(
  "C06",
  "squeeze",
  ["public_stair", 2, 7],
  ["chapel_landing", 2, 6],
  ["healthy"],
  "through the screen",
);
connect(
  "C07",
  "door",
  ["chapel_landing", 1, 5],
  ["chapel", 5, 6],
  people,
  "through chapel door",
);
connect(
  "C08",
  "walk",
  ["chapel", 6, 1],
  ["dry_alcove", 1, 3],
  all,
  "from the alcove",
);
connect(
  "C09",
  "stair",
  ["chapel_landing", 7, 2],
  ["maintenance_stair", 1, 1],
  ["healthy", "listener"],
  "from stair",
);
connect(
  "C10",
  "stair",
  ["maintenance_stair", 1, 8],
  ["oil_cellar", 1, 1],
  ["healthy"],
  "from below",
);
connect(
  "C11",
  "lift",
  ["oil_cellar", 6, 4],
  ["lift_shaft", 1, 3],
  people,
  "overhead",
);
connect(
  "C11",
  "lift",
  ["chapel_landing", 8, 5],
  ["lift_shaft", 2, 3],
  people,
  "from the shaft",
);
connect(
  "C11",
  "lift",
  ["receiving_bay", 3, 3],
  ["lift_shaft", 3, 3],
  people,
  "below",
);

export const FRAMES: Record<
  FrameId,
  { space: SpaceId; tile: Tile; label: string }
> = {
  F1: { space: "pepins", tile: tile(5, 5), label: "The second cup" },
  F2: { space: "public_stair", tile: tile(2, 7), label: "The squeeze" },
  F3: { space: "chapel_landing", tile: tile(4, 4), label: "The two replies" },
  F4: { space: "chapel_landing", tile: tile(3, 6), label: "Six jars" },
  F5: { space: "lift_shaft", tile: tile(2, 2), label: "The ride" },
  F6: { space: "ogdens", tile: tile(6, 5), label: "Chalk on the mug" },
};
