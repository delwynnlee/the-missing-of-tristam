import { describe, expect, it } from "vitest";
import {
  COPY_DELAY_MS,
  INTAKE_DELAY_MS,
  REPLY_DELAY_MS,
  WHISTLE_MS,
} from "../content/cues/house-call";
import {
  Simulation,
  SPACES,
  TICKS_PER_SECOND,
  traversalBlocker,
  type SpaceId,
} from "./index";

function settle(sim: Simulation) {
  sim.step();
  for (let i = 0; sim.ledger.route.length || sim.ledger.pending; i++) {
    if (i > 3000) throw new Error("Greybox approach did not finish");
    sim.step();
  }
}

function visit(sim: Simulation, id: string, space: SpaceId) {
  sim.enter(id, space);
  settle(sim);
  expect(sim.ledger.space).toBe(space);
}
function use(sim: Simulation, id: string, verb: string) {
  sim.interact(id, verb);
  settle(sim);
}
function latest(sim: Simulation) {
  return sim.events.at(-1)?.caption;
}
function reachLanding(sim: Simulation) {
  visit(sim, "C03", "churchyard");
  visit(sim, "C04", "public_stair");
  visit(sim, "C06", "chapel_landing");
}

describe("M1 traversable oil route", () => {
  it("walks C01 through C12 in a single deterministic session and replays the entire ledger", () => {
    const sim = new Simulation(42);
    visit(sim, "C01", "ogdens");
    visit(sim, "C01", "town_square");
    visit(sim, "C02", "pepins");
    use(sim, "shelf", "take");
    expect(sim.ledger.scroll).toBe("carried");
    use(sim, "shelf", "inspect");
    expect(latest(sim)).toMatch(/empty shelf/);
    visit(sim, "C02", "town_square");
    reachLanding(sim);
    sim.enter("C07");
    settle(sim);
    expect(sim.ledger.space).toBe("chapel_landing");
    use(sim, "chapel_door", "knock");
    visit(sim, "C07", "chapel");
    visit(sim, "C08", "dry_alcove");
    visit(sim, "C08", "chapel");
    visit(sim, "C07", "chapel_landing");
    visit(sim, "C09", "maintenance_stair");
    visit(sim, "C10", "oil_cellar");
    use(sim, "jar", "use");
    use(sim, "jar", "inspect");
    expect(latest(sim)).toMatch(/clear timber runner/);
    visit(sim, "C11", "lift_shaft");
    visit(sim, "C11", "chapel_landing");
    visit(sim, "C11", "lift_shaft");
    visit(sim, "C11", "receiving_bay");
    use(sim, "street_bar", "use");
    visit(sim, "C05", "churchyard");
    visit(sim, "C05", "receiving_bay");
    sim.portal();
    settle(sim);
    expect(sim.ledger.space).toBe("town_square");
    expect(sim.ledger.scroll).toBe("spent");
    expect(
      new Set(sim.events.filter((e) => e.kind === "travel").map((e) => e.cue)),
    ).toEqual(
      new Set(
        Array.from(
          { length: 12 },
          (_, n) => "C" + String(n + 1).padStart(2, "0"),
        ),
      ),
    );
    const replay = Simulation.replay(
      sim.seed,
      JSON.parse(JSON.stringify(sim.commands)),
      sim.ledger.tick,
    );
    expect(replay.hash()).toBe(sim.hash());
    expect(replay.events).toEqual(sim.events);
  });

  it("requires an unjammed cradle at the boarding sill; recall works after leaving it at a different stop", () => {
    const sim = new Simulation();
    reachLanding(sim);
    use(sim, "chain_chapel", "pull");
    expect(sim.ledger.cradle).toBe("oil_cellar");
    sim.enter("C11");
    settle(sim);
    expect(sim.ledger.space).toBe("chapel_landing");
    visit(sim, "C09", "maintenance_stair");
    visit(sim, "C10", "oil_cellar");
    use(sim, "jar", "use");
    visit(sim, "C10", "maintenance_stair");
    visit(sim, "C09", "chapel_landing");
    sim.enter("C11");
    settle(sim);
    expect(latest(sim)).toMatch(/empty/);
    use(sim, "chain_chapel", "pull");
    expect(sim.ledger.cradle).toBe("chapel_landing");
    use(sim, "cradle", "board");
    expect(sim.ledger.space).toBe("lift_shaft");
    visit(sim, "C11", "oil_cellar");
    expect(sim.ledger.cradle).toBe("oil_cellar");
  });

  it("keeps a barred street door shut outside and spends a portal only on a valid departure", () => {
    const sim = new Simulation();
    visit(sim, "C02", "pepins");
    use(sim, "shelf", "take");
    sim.portal();
    settle(sim);
    expect(sim.ledger.scroll).toBe("carried");
    visit(sim, "C02", "town_square");
    visit(sim, "C03", "churchyard");
    sim.enter("C05");
    settle(sim);
    expect(sim.ledger.space).toBe("churchyard");
    expect(sim.ledger.streetBar).toBe("barred");
    visit(sim, "C04", "public_stair");
    sim.enter("C12");
    settle(sim);
    expect(sim.ledger.scroll).toBe("spent");
    visit(sim, "C02", "pepins");
    use(sim, "shelf", "take");
    expect(sim.ledger.scroll).toBe("spent");
  });

  it("a splinted traveler stops at the squeeze and maintenance stair; a skeleton cannot follow through the squeeze", () => {
    const sim = new Simulation();
    reachLanding(sim);
    use(sim, "chapel_door", "knock");
    visit(sim, "C07", "chapel");
    use(sim, "berta", "join");
    visit(sim, "C07", "chapel_landing");
    for (const id of ["C06", "C09"]) {
      sim.enter(id);
      settle(sim);
      expect(sim.ledger.space).toBe("chapel_landing");
    }
    const squeeze = SPACES.chapel_landing.exits.find((e) => e.id === "C06")!;
    expect(traversalBlocker(sim.ledger, squeeze, "skeleton")).toBeTruthy();
    visit(sim, "C07", "chapel");
    use(sim, "berta", "release");
    visit(sim, "C07", "chapel_landing");
    visit(sim, "C06", "public_stair");
  });

  it("portal rescue leaves both neighbors in town and the carrier free to go back through the squeeze", () => {
    const sim = new Simulation();
    visit(sim, "C02", "pepins");
    use(sim, "shelf", "take");
    visit(sim, "C02", "town_square");
    reachLanding(sim);
    use(sim, "chapel_door", "knock");
    visit(sim, "C07", "chapel");
    use(sim, "berta", "join");
    sim.portal();
    settle(sim);
    expect(sim.ledger).toMatchObject({
      space: "town_square",
      party: false,
      pairHome: true,
      streetBar: "barred",
    });
    reachLanding(sim);
    visit(sim, "C07", "chapel");
    use(sim, "berta", "join");
    expect(sim.ledger.party).toBe(false);
  });

  it("an interrupted approach cannot operate a fixture from across the room", () => {
    const sim = new Simulation();
    visit(sim, "C02", "pepins");
    sim.interact("shelf", "take");
    sim.step();
    const next = sim.ledger.route[0];
    expect(next).toBeTruthy();
    sim.walkTo(next!);
    settle(sim);
    expect(sim.ledger.scroll).toBe("shelf");
    expect(sim.ledger.pending).toBeNull();
  });
});

describe("M1 staged frame and listening spike", () => {
  it("stages all six fixed frames and an isolated gate memory without recording a physical crossing", () => {
    const sim = new Simulation();
    for (const preset of ["F1", "F2", "F3", "F4", "F5", "F6"] as const) {
      sim.stage(preset);
      sim.step();
      expect(sim.ledger.frame).toBe(preset);
    }
    sim.previewGate();
    sim.step();
    expect(sim.ledger.space).toBe("gate_memory");
    expect(sim.events.filter((e) => e.kind === "travel")).toHaveLength(0);
    sim.restart();
    sim.step();
    expect(sim.ledger.space).toBe("town_square");
    expect(sim.ledger.party).toBe(false);
  });

  it("schedules Ansel’s reply after the call, then the listener half a breath after the reply; visual and pan share each cue tick", () => {
    const sim = new Simulation();
    sim.stage("F3");
    sim.step();
    expect(sim.events).toHaveLength(0);
    sim.call();
    for (let i = 0; i < 300; i++) sim.step();
    const cues = sim.events.filter((e) => e.kind === "sound");
    expect(cues.map((e) => e.cue)).toEqual([
      "house_call",
      "door_reply",
      "listener_breath",
      "stair_copy",
    ]);
    const delay = (ms: number) => Math.ceil((ms * TICKS_PER_SECOND) / 1000);
    expect(cues[1]!.tick - cues[0]!.tick).toBe(
      delay(WHISTLE_MS + REPLY_DELAY_MS),
    );
    expect(cues[2]!.tick - cues[1]!.tick).toBe(
      delay(WHISTLE_MS + INTAKE_DELAY_MS),
    );
    expect(cues[3]!.tick - cues[1]!.tick).toBe(
      delay(WHISTLE_MS + COPY_DELAY_MS),
    );
    expect(cues[1]).toMatchObject({
      pan: -0.8,
      caption: "Whistle through chapel door",
      visual: "latch",
    });
    expect(cues[3]).toMatchObject({
      pan: 0.8,
      caption: "Same whistle, from stair",
      visual: "dust",
    });
    expect(
      Simulation.replay(sim.seed, sim.commands, sim.ledger.tick).events,
    ).toEqual(sim.events);
  });

  it("cancels the landing echo sequence when the player leaves or switches frame", () => {
    const sim = new Simulation();
    sim.stage("F3");
    sim.step();
    sim.call();
    sim.step();
    sim.stage("F6");
    sim.step();
    for (let i = 0; i < 300; i++) sim.step();
    expect(sim.events.map((e) => e.cue)).toEqual(["house_call"]);
  });
});
