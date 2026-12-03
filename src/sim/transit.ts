import type { Exit, Mover, SpaceId } from "./world";

export type Dock = "oil_cellar" | "chapel_landing" | "receiving_bay";

export function isDock(space: SpaceId): space is Dock {
  return (
    space === "oil_cellar" ||
    space === "chapel_landing" ||
    space === "receiving_bay"
  );
}

export function inCathedral(space: SpaceId): boolean {
  return (
    isDock(space) ||
    space === "chapel" ||
    space === "dry_alcove" ||
    space === "maintenance_stair" ||
    space === "public_stair" ||
    space === "lift_shaft"
  );
}

export interface PassageState {
  readonly space: SpaceId;
  readonly runner: "jammed" | "clear";
  readonly streetBar: "barred" | "drawn";
  readonly cradle: Dock;
  readonly chapelDoor: "closed" | "open";
  readonly chair: boolean;
}

/** Greybox fixtures share these rules with actual carrier/party crossings. */
export function traversalBlocker(
  state: PassageState,
  edge: Exit,
  mover: Mover,
): string | null {
  if (!edge.allow.some((allowed) => allowed === mover)) {
    if (edge.id === "C06")
      return "Only a healthy traveler fits through the break in the screen.";
    if (mover === "splinted") return "Berta's splint catches on the stair.";
    return "This passage is too narrow.";
  }
  if (mover === "listener" && edge.to !== "maintenance_stair")
    return "The listener stays in the shadow of the stair.";
  if (mover === "skeleton" && edge.to !== "public_stair")
    return "The skeleton stays on the public stair.";
  if (edge.id === "C05") {
    if (state.streetBar === "barred")
      return "A timber bar holds the street door shut from inside.";
    if (mover === "splinted" && !state.chair)
      return "Fetch the chair to the open street door first.";
  }
  if (edge.id === "C07" && state.chapelDoor === "closed")
    return "The door is latched. Knock to be let in.";
  if (edge.id === "C11") {
    if (state.runner === "jammed")
      return "A broken oil jar jams the runner in the cellar.";
    if (isDock(state.space) && state.cradle !== state.space)
      return "The sill is empty. Pull the chain to call the cradle.";
  }
  return null;
}
