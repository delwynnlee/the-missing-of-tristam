import "./style.css";
import {
  Simulation,
  TICKS_PER_SECOND,
  type Action,
  type SimEvent,
} from "./sim";
import {
  FRAMES,
  SPACES,
  isWalkable,
  type Exit,
  type FrameId,
  type SpaceId,
  type Tile,
  type WorldObject,
} from "./sim/world";
import { drawRoom, pickTarget, screenToTile } from "./view/render";
import { RoomAudio } from "./view/audio";
import { inCathedral } from "./sim/transit";

function element<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing playtest element: ${id}`);
  return node as T;
}
function button(text: string, click: () => void): HTMLButtonElement {
  const node = document.createElement("button");
  node.textContent = text;
  node.addEventListener("click", click);
  return node;
}

const canvas = element<HTMLCanvasElement>("room");
const context = canvas.getContext("2d");
if (!context) throw new Error("Canvas 2D is required.");
const ctx: CanvasRenderingContext2D = context;
const developerBuild = import.meta.env.DEV || import.meta.env.MODE === "test";
const params = new URLSearchParams(location.search);
const sim = new Simulation(
  1,
  developerBuild && params.get("room") === "test_room"
    ? "test_room"
    : "town_square",
);
const audio = new RoomAudio();
const inspector = element("inspector");
const inspectButton = element<HTMLButtonElement>("inspect");
const grayscale = element<HTMLInputElement>("gray");
const speakers = element<HTMLInputElement>("speaker");
const captions = element<HTMLInputElement>("captions");
const caption = element("caption");
const muteButton = element<HTMLButtonElement>("mute");
const pauseButton = element<HTMLButtonElement>("pause");
const pauseScreen = element("pause-screen");
const ledger = element("ledger");
const soundLog = element("sound-log");
const framePicker = element<HTMLSelectElement>("frame-picker");
const nearby = element<HTMLDetailsElement>("nearby");
const locationName = element("location");
const level = element("level");
const objectPanel = element("object-panel");
const objectTitle = element("object-title");
const verbs = element("verbs");
const hoverLabel = element("hover-label");
const exits = element("exits");
const objects = element("objects");
const portal = element<HTMLButtonElement>("portal");
const call = element<HTMLButtonElement>("call");

let hover: Tile | null = null;
let hoveredId: string | null = null;
let destination: Tile | null = null;
let selectedObject: WorldObject | null = null;
let paused = false;
let audioEnabled = false;
let userSetAudio = false;
let facesRight = false;
let captionUntil = 0;
let importantUntil = 0;
let doorCue = -1000;
let firstReply = "";
let stairCue = -1000;
let lastInspectorTick = -100;
let activeSpace: SpaceId | null = null;

if (params.get("playtest") === "landing") {
  sim.stage("F3");
  nearby.open = false;
  captions.checked = params.get("captions") !== "off";
}

function space() {
  return SPACES[sim.ledger.space];
}
function clearHover() {
  hover = null;
  hoveredId = null;
  hoverLabel.hidden = true;
}
function clearSelection() {
  selectedObject = null;
  objectPanel.hidden = true;
}
function enableUIAudio(on: boolean) {
  return audio.setEnabled(on).then((enabled) => {
    audioEnabled = enabled;
    muteButton.textContent = enabled ? "Sound on" : "Sound off";
    muteButton.setAttribute("aria-pressed", String(enabled));
  });
}
function activateSound() {
  if (userSetAudio) return;
  userSetAudio = true;
  void enableUIAudio(true);
}
muteButton.addEventListener("click", () => {
  userSetAudio = true;
  void enableUIAudio(!audioEnabled);
});

function showEvents(event: SimEvent) {
  audio.play(event, sim.ledger.tick);
  const now = event.tick;
  if (event.cue === "door_reply") firstReply = event.caption;
  if (event.visual === "latch") doorCue = now;
  if (event.visual === "dust") stairCue = now;
  if (
    !event.caption ||
    !captions.checked ||
    (event.kind === "footstep" && now < importantUntil)
  )
    return;
  const line =
    event.kind === "footstep"
      ? `${event.caption}, ${event.perceivedSource}`
      : event.caption;
  // The first reply stays readable while the second arrives from another source.
  if (
    ["listener_breath", "stair_copy"].includes(event.cue) &&
    doorCue >= now - 120
  ) {
    caption.textContent = firstReply + "\n" + line;
  } else {
    caption.textContent = line;
  }
  caption.hidden = false;
  captionUntil = now + (event.kind === "footstep" ? 48 : 270);
  if (event.kind !== "footstep") importantUntil = captionUntil;
}

function updateInspector() {
  if (inspector.hidden) return;
  ledger.textContent = JSON.stringify(sim.ledger, null, 2);
  const entries = sim.events
    .filter((e) => e.kind === "footstep" || e.kind === "sound")
    .slice(-8)
    .reverse();
  soundLog.replaceChildren(
    ...(entries.length
      ? entries.map((event) => {
          const item = document.createElement("li");
          item.textContent = `${event.tick} · ${speakers.checked ? event.source + " · " : ""}${event.caption}`;
          return item;
        })
      : [document.createTextNode("No sound events yet.")]),
  );
  lastInspectorTick = sim.ledger.tick;
}
function setInspector(open: boolean) {
  inspector.hidden = !open;
  inspectButton.setAttribute("aria-expanded", String(open));
  if (open) {
    clearHover();
    updateInspector();
  }
}
inspectButton.addEventListener("click", () => setInspector(inspector.hidden));
element("close-inspector").addEventListener("click", () => {
  setInspector(false);
  inspectButton.focus();
});
speakers.addEventListener("change", updateInspector);
captions.addEventListener("change", () => {
  if (!captions.checked) caption.hidden = true;
});

function pause(value: boolean) {
  paused = value;
  pauseScreen.hidden = !value;
  pauseButton.setAttribute("aria-pressed", String(value));
  pauseButton.textContent = value ? "Resume" : "Pause";
  audio.setPaused(paused || document.hidden);
  if (value) element("resume").focus();
  else canvas.focus({ preventScroll: true });
}
pauseButton.addEventListener("click", () => pause(!paused));
element("resume").addEventListener("click", () => pause(false));

function moveTo(tile: Tile) {
  if (paused || !isWalkable(tile, sim.ledger.space)) return;
  clearSelection();
  sim.walkTo(tile);
  destination = tile;
}
function travel(exit: Exit) {
  if (paused) return;
  activateSound();
  clearSelection();
  sim.enter(exit.id, exit.to);
  destination = exit.tile;
}
function selectObject(obj: WorldObject) {
  if (paused) return;
  selectedObject = obj;
  objectPanel.hidden = false;
  objectTitle.textContent = obj.label;
  verbs.replaceChildren(
    ...obj.verbs.map((verb) => {
      const b = button(verb.charAt(0).toUpperCase() + verb.slice(1), () => {
        if (paused) return;
        activateSound();
        sim.interact(obj.id, verb);
        destination = obj.approach;
      });
      b.dataset.verb = verb;
      return b;
    }),
  );
}
element("close-object").addEventListener("click", clearSelection);

function updateRoom() {
  const map = space();
  if (map.id !== activeSpace) {
    activeSpace = map.id;
    clearHover();
    clearSelection();
    destination = null;
    locationName.textContent = map.label;
    // Fit compact rooms more tightly on portrait touch screens, keeping both ends of the floor visible.
    const roomWidth = (map.width + map.height) * 32 + 96;
    canvas
      .closest<HTMLElement>(".stage")!
      .style.setProperty(
        "--portrait-zoom",
        String(Math.max(1, Math.min(1.65, canvas.width / roomWidth))),
      );
    level.textContent = map.level;
    canvas.setAttribute(
      "aria-label",
      map.label +
        ". Click a floor tile to walk or select a passage or object below.",
    );
    exits.replaceChildren(
      ...map.exits.map((exit) => {
        const b = button(SPACES[exit.to].label, () => travel(exit));
        b.dataset.exit = exit.id;
        b.dataset.to = exit.to;
        return b;
      }),
    );
    objects.replaceChildren(
      ...map.objects.map((obj) => {
        const b = button(obj.label, () => selectObject(obj));
        b.dataset.object = obj.id;
        return b;
      }),
    );
    doorCue = -1000;
    stairCue = -1000;
  }
  call.hidden = map.id === "test_room" || map.id === "gate_memory";
  portal.hidden = sim.ledger.scroll !== "carried" || !inCathedral(map.id);
}
function doCall() {
  if (paused || call.hidden) return;
  activateSound();
  sim.call();
}
call.addEventListener("click", doCall);
portal.addEventListener("click", () => {
  if (!paused) {
    activateSound();
    sim.portal();
  }
});

function pointer(event: PointerEvent | MouseEvent) {
  const b = canvas.getBoundingClientRect();
  const x = ((event.clientX - b.left) * canvas.width) / b.width;
  const y = ((event.clientY - b.top) * canvas.height) / b.height;
  const map = space();
  const tile = screenToTile(x, y, map.id);
  const hit = pickTarget(x, y, map.id);
  const sameTile = (other: Tile) => tile.x === other.x && tile.y === other.y;
  const obj =
    hit?.kind === "object"
      ? map.objects.find((o) => o.id === hit.id)
      : hit
        ? undefined
        : map.objects.find((o) => sameTile(o.tile));
  const exit =
    hit?.kind === "exit"
      ? map.exits.find((e) => e.to === hit.id)
      : hit
        ? undefined
        : map.exits.find((e) => sameTile(e.tile));
  return {
    tile,
    obj,
    exit,
    left: event.clientX - b.left,
    top: event.clientY - b.top,
    width: b.width,
    height: b.height,
  };
}
canvas.addEventListener("pointermove", (event) => {
  if (paused || !inspector.hidden) {
    clearHover();
    return;
  }
  const { tile, obj, exit, left, top, width, height } = pointer(event);
  hover = isWalkable(tile, sim.ledger.space) ? tile : null;
  hoveredId = obj?.id ?? exit?.to ?? null;
  hoverLabel.hidden = !hoveredId || event.pointerType === "touch";
  hoverLabel.textContent = obj?.label ?? (exit ? SPACES[exit.to].label : "");
  hoverLabel.style.left =
    Math.max(3, Math.min(left + 12, width - hoverLabel.offsetWidth - 3)) + "px";
  hoverLabel.style.top = Math.max(3, Math.min(top + 12, height - 30)) + "px";
  canvas.style.cursor = hover || hoveredId ? "pointer" : "default";
});
canvas.addEventListener("pointerleave", clearHover);
function chooseTarget(event: MouseEvent) {
  if (paused) return;
  canvas.focus({ preventScroll: true });
  activateSound();
  const { tile, obj, exit } = pointer(event);
  if (obj) selectObject(obj);
  else if (exit) travel(exit);
  else moveTo(tile);
}
canvas.addEventListener("click", chooseTarget);
canvas.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  chooseTarget(event);
});

const directions: Record<string, Tile> = {
  ArrowRight: { x: 1, y: 0 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
};
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!inspector.hidden && !paused) {
      setInspector(false);
      canvas.focus();
    } else if (!objectPanel.hidden && !paused) {
      clearSelection();
      canvas.focus();
    } else pause(!paused);
    event.preventDefault();
    return;
  }
  if (document.activeElement !== canvas) return;
  if (event.key === "1") {
    doCall();
    event.preventDefault();
    return;
  }
  if (!directions[event.key]) return;
  event.preventDefault();
  activateSound();
  const { x, y } = destination ?? sim.ledger.tile;
  const d = directions[event.key];
  moveTo({ x: x + d.x, y: y + d.y });
});

function tick() {
  const events = sim.step();
  updateRoom();
  events.forEach(showEvents);
  if (!caption.hidden && sim.ledger.tick >= captionUntil) caption.hidden = true;
  if (!sim.ledger.route.length) destination = null;
  return events;
}

const stepMs = 1000 / TICKS_PER_SECOND;
function draw() {
  const state = sim.ledger,
    next = state.route[0];
  if (next) {
    const dx = next.x - state.tile.x - (next.y - state.tile.y);
    if (dx) facesRight = dx > 0;
  }
  drawRoom(ctx, {
    space: state.space,
    stage: state.frame,
    party: state.party,
    pairHome: state.pairHome,
    carrier: sim.position,
    facesRight,
    hover: paused ? null : hover,
    hoveredId: hoveredId ?? selectedObject?.id ?? null,
    destination,
    grayscale: grayscale.checked,
    time: state.tick * stepMs,
    cues: {
      door: Math.max(0, 1 - (state.tick - doorCue) / 48),
      stair: Math.max(0, 1 - (state.tick - stairCue) / 54),
    },
    flags: {
      chip: state.chip,
      streetBar: state.streetBar === "drawn",
      runnerClear: state.runner === "clear",
      scrollCarried: state.scroll !== "shelf",
      chapelOpen: state.chapelDoor === "open",
      cradleHere: state.cradle === state.space,
    },
  });
}

function changeFixture(change: () => void) {
  audio.setPaused(true);
  caption.hidden = true;
  caption.textContent = "";
  importantUntil = 0;
  clearSelection();
  clearHover();
  destination = null;
  doorCue = -1000;
  stairCue = -1000;
  change();
  tick();
  draw();
  setInspector(false);
  audio.setPaused(paused || document.hidden);
}
for (const [id, frame] of Object.entries(FRAMES))
  framePicker.add(new Option(id + " · " + frame.label, id));
framePicker.add(new Option("Gate memory", "gate_memory"));
element("show-frame").addEventListener("click", () => {
  if (framePicker.value === "gate_memory")
    changeFixture(() => sim.previewGate());
  else changeFixture(() => sim.stage(framePicker.value as FrameId));
});
element("restart").addEventListener("click", () =>
  changeFixture(() => sim.restart()),
);

function hooks() {
  return {
    ledger: () => structuredClone(sim.ledger),
    hash: () => sim.hash(),
    dispatch: (command: Action) => sim.dispatch(command),
    events: (sinceTick = 0) => sim.events.filter((e) => e.tick >= sinceTick),
    commands: () => structuredClone(sim.commands),
    stage: async (frame: FrameId) => {
      changeFixture(() => sim.stage(frame));
    },
    runUntil: (pred: (event: SimEvent) => boolean, maxTicks: number) => {
      audio.setPaused(true);
      const events: SimEvent[] = [];
      for (let i = 0; i < maxTicks; i++) {
        const batch = tick();
        events.push(...batch);
        if (batch.some(pred)) break;
      }
      draw();
      audio.setPaused(paused || document.hidden);
      return events;
    },
  };
}
declare global {
  interface Window {
    __tmot?: ReturnType<typeof hooks>;
  }
}
if (developerBuild) window.__tmot = hooks();

let previous = performance.now();
let elapsed = 0;
function frame(now: number) {
  elapsed +=
    paused || document.hidden ? 0 : Math.min(100, Math.max(0, now - previous));
  previous = now;
  while (elapsed >= stepMs) {
    tick();
    elapsed -= stepMs;
  }
  draw();
  if (!inspector.hidden && sim.ledger.tick - lastInspectorTick >= 12)
    updateInspector();
  requestAnimationFrame(frame);
}
document.addEventListener("visibilitychange", () => {
  previous = performance.now();
  elapsed = 0;
  audio.setPaused(paused || document.hidden);
});
updateRoom();
requestAnimationFrame(frame);
