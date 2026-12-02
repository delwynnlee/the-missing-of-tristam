import "./style.css";
import {
  isWalkable,
  Simulation,
  TICKS_PER_SECOND,
  type SimEvent,
  type Tile,
} from "./sim";
import { drawRoom, screenToTile } from "./view/render";

function element<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing playtest element: ${id}`);
  return node as T;
}

const canvas = element<HTMLCanvasElement>("room");
const context = canvas.getContext("2d");
if (!context) throw new Error("Canvas 2D is required.");
const ctx: CanvasRenderingContext2D = context;
const sim = new Simulation();
const inspector = element("inspector");
const inspectButton = element<HTMLButtonElement>("inspect");
const grayscale = element<HTMLInputElement>("gray");
const speakers = element<HTMLInputElement>("speaker");
const caption = element("caption");
const muteButton = element<HTMLButtonElement>("mute");
const pauseButton = element<HTMLButtonElement>("pause");
const pauseScreen = element("pause-screen");
const ledger = element("ledger");
const soundLog = element("sound-log");

let hover: Tile | null = null;
let destination: Tile | null = null;
let paused = false;
let speakerAudio: AudioContext | undefined;
let audioEnabled = false;
let captionUntilTick = 0;
let facesRight = false;
let lastInspectorTick = -100;

function updateInspector() {
  if (inspector.hidden) return;
  ledger.textContent = JSON.stringify(sim.ledger, null, 2);
  const entries = sim.events.slice(-6).reverse();
  if (entries.length === 0) {
    const item = document.createElement("li");
    item.textContent = "Waiting for a footstep.";
    soundLog.replaceChildren(item);
  } else {
    soundLog.replaceChildren(
      ...entries.map((event) => {
        const item = document.createElement("li");
        const source = speakers.checked ? "Carrier · " : "";
        item.textContent = `${event.tick} · ${source}${event.caption} · ${event.perceivedSource}`;
        return item;
      }),
    );
  }
  lastInspectorTick = sim.ledger.tick;
}

function setInspector(open: boolean) {
  inspector.hidden = !open;
  inspectButton.setAttribute("aria-expanded", String(open));
  if (open) updateInspector();
}
inspectButton.addEventListener("click", () => setInspector(inspector.hidden));
element("close-inspector").addEventListener("click", () => {
  setInspector(false);
  inspectButton.focus();
});
speakers.addEventListener("change", updateInspector);

function setPaused(value: boolean) {
  paused = value;
  pauseScreen.hidden = !paused;
  pauseButton.setAttribute("aria-pressed", String(paused));
  pauseButton.textContent = paused ? "Resume" : "Pause";
  if (paused) element("resume").focus();
  else canvas.focus({ preventScroll: true });
}
pauseButton.addEventListener("click", () => setPaused(!paused));
element("resume").addEventListener("click", () => setPaused(false));

muteButton.addEventListener("click", async () => {
  try {
    speakerAudio ??= new AudioContext();
    if (audioEnabled) await speakerAudio.suspend();
    else await speakerAudio.resume();
    audioEnabled = speakerAudio.state === "running";
    muteButton.textContent = audioEnabled ? "Sound on" : "Sound off";
    muteButton.setAttribute("aria-pressed", String(audioEnabled));
  } catch {
    muteButton.textContent = "Audio unavailable";
    muteButton.disabled = true;
  }
});

function showFootstep(event: SimEvent) {
  caption.textContent = `${event.caption}, ${event.perceivedSource}`;
  caption.hidden = false;
  captionUntilTick = event.tick + 48;
  if (!audioEnabled || !speakerAudio) return;
  const audio = speakerAudio;
  const start = audio.currentTime;
  const thud = audio.createOscillator();
  const envelope = audio.createGain();
  thud.type = "triangle";
  thud.frequency.setValueAtTime(112 + (event.variant % 4) * 8, start);
  thud.frequency.exponentialRampToValueAtTime(45, start + 0.085);
  envelope.gain.setValueAtTime(0.001, start);
  envelope.gain.exponentialRampToValueAtTime(0.065, start + 0.005);
  envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.095);
  thud.connect(envelope).connect(audio.destination);
  thud.onended = () => {
    thud.disconnect();
    envelope.disconnect();
  };
  thud.start(start);
  thud.stop(start + 0.1);
}

function moveTo(tile: Tile) {
  if (!isWalkable(tile) || paused) return;
  sim.walkTo(tile);
  destination = tile;
}
function pointerTile(event: PointerEvent | MouseEvent): Tile {
  const bounds = canvas.getBoundingClientRect();
  return screenToTile(
    ((event.clientX - bounds.left) * canvas.width) / bounds.width,
    ((event.clientY - bounds.top) * canvas.height) / bounds.height,
  );
}
canvas.addEventListener("pointermove", (event) => {
  const tile = pointerTile(event);
  hover = isWalkable(tile) ? tile : null;
  canvas.style.cursor = hover ? "pointer" : "default";
});
canvas.addEventListener("pointerleave", () => {
  hover = null;
});
canvas.addEventListener("click", (event) => {
  canvas.focus({ preventScroll: true });
  moveTo(pointerTile(event));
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
    } else setPaused(!paused);
    event.preventDefault();
    return;
  }
  if (document.activeElement !== canvas || !directions[event.key]) return;
  event.preventDefault();
  const { x, y } = destination ?? sim.ledger.tile;
  const direction = directions[event.key];
  moveTo({ x: x + direction.x, y: y + direction.y });
});

function tick() {
  const events = sim.step();
  events.forEach(showFootstep);
  if (!caption.hidden && sim.ledger.tick >= captionUntilTick)
    caption.hidden = true;
  if (destination && sim.ledger.route.length === 0) destination = null;
  return events;
}

function hooks() {
  return {
    ledger: () => structuredClone(sim.ledger),
    hash: () => sim.hash(),
    dispatch: (command: { move: Tile }) => moveTo(command.move),
    events: (sinceTick = 0) =>
      sim.events.filter((event) => event.tick >= sinceTick),
    commands: () => structuredClone(sim.commands),
    runUntil: (pred: (event: SimEvent) => boolean, maxTicks: number) => {
      const events: SimEvent[] = [];
      for (let i = 0; i < maxTicks; i++) {
        const next = tick();
        events.push(...next);
        if (next.some(pred)) break;
      }
      return events;
    },
  };
}
declare global {
  interface Window {
    __tmot?: ReturnType<typeof hooks>;
  }
}
if (import.meta.env.DEV || import.meta.env.MODE === "test")
  window.__tmot = hooks();

const stepMs = 1000 / TICKS_PER_SECOND;
let previous = performance.now();
let elapsed = 0;
function frame(now: number) {
  elapsed += paused ? 0 : Math.min(100, Math.max(0, now - previous));
  previous = now;
  while (elapsed >= stepMs) {
    tick();
    elapsed -= stepMs;
  }
  const next = sim.ledger.route[0];
  if (next) {
    const here = sim.ledger.tile;
    const screenDirection = next.x - here.x - (next.y - here.y);
    if (screenDirection !== 0) facesRight = screenDirection > 0;
  }
  drawRoom(ctx, {
    carrier: sim.position,
    facesRight,
    hover: paused ? null : hover,
    destination,
    grayscale: grayscale.checked,
    time: sim.ledger.tick * stepMs,
  });
  if (!inspector.hidden && sim.ledger.tick - lastInspectorTick >= 12)
    updateInspector();
  requestAnimationFrame(frame);
}
document.addEventListener("visibilitychange", () => {
  previous = performance.now();
  elapsed = 0;
});
requestAnimationFrame(frame);
