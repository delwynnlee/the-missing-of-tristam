import { expect, test, type Page } from "@playwright/test";

import { tileToScreen } from "../../src/view/render/projection";

function ledger(page: Page) {
  return page.evaluate(() => window.__tmot!.ledger());
}

async function cross(page: Page, connection: string, to: string) {
  await page.locator(`[data-exit="${connection}"][data-to="${to}"]`).click();
  await expect
    .poll(async () => (await ledger(page)).space, { timeout: 12000 })
    .toBe(to);
}

async function useObject(page: Page, object: string, verb: string) {
  await page.locator(`[data-object="${object}"]`).click();
  await page.locator(`[data-verb="${verb}"]`).click();
}

test("walk the oil route through every connection using playtest controls", async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.goto("/");
  await expect.poll(async () => (await ledger(page)).space).toBe("town_square");

  await cross(page, "C01", "ogdens");
  await cross(page, "C01", "town_square");
  await cross(page, "C02", "pepins");
  // Pick the actual prop through the canvas. Its label and inspect evidence
  // must be reachable by the same pointer route the owner will play.
  const letter = tileToScreen({ x: 4, y: 2 }, "pepins");
  const bounds = await page.locator("#room").boundingBox();
  if (!bounds) throw new Error("Missing play surface");
  const x = bounds.x + (letter.x / 960) * bounds.width;
  const y = bounds.y + (letter.y / 540) * bounds.height;
  await page.mouse.move(x, y);
  await expect(page.locator("#hover-label")).toContainText("Folded letter");
  await page.mouse.click(x, y);
  await page.locator('[data-verb="inspect"]').click();
  await expect(page.locator("#caption")).toContainText(
    "A wet ring on the address.",
    { timeout: 12000 },
  );
  await useObject(page, "shelf", "take");
  await expect
    .poll(async () => (await ledger(page)).scroll, { timeout: 12000 })
    .toBe("carried");
  await cross(page, "C02", "town_square");
  await cross(page, "C03", "churchyard");
  await cross(page, "C04", "public_stair");
  await cross(page, "C06", "chapel_landing");

  await page.locator("#call").click();
  const captions = page.locator("#caption");
  await expect(captions).toContainText("Whistle through chapel door");
  await expect(captions).toContainText("Same whistle, from stair");
  const replies = await page.evaluate(() =>
    window
      .__tmot!.events()
      .filter(
        (event) => event.cue === "door_reply" || event.cue === "stair_copy",
      ),
  );
  expect(replies.map((event) => event.cue)).toEqual([
    "door_reply",
    "stair_copy",
  ]);
  expect(replies[0]!.pan).toBeLessThan(0);
  expect(replies[1]!.pan).toBeGreaterThan(0);
  expect(replies[0]!.visual).toBe("latch");
  expect(replies[1]!.visual).toBe("dust");
  expect(replies[1]!.tick).toBeGreaterThan(replies[0]!.tick);

  await useObject(page, "chapel_door", "knock");
  await expect
    .poll(async () => (await ledger(page)).chapelDoor, { timeout: 12000 })
    .toBe("open");
  await cross(page, "C07", "chapel");
  await cross(page, "C08", "dry_alcove");
  await cross(page, "C08", "chapel");
  await cross(page, "C07", "chapel_landing");
  await cross(page, "C09", "maintenance_stair");
  await cross(page, "C10", "oil_cellar");
  await useObject(page, "jar", "use");
  await expect
    .poll(async () => (await ledger(page)).runner, { timeout: 12000 })
    .toBe("clear");

  await cross(page, "C11", "lift_shaft");
  await cross(page, "C11", "chapel_landing");
  await cross(page, "C11", "lift_shaft");
  await cross(page, "C11", "receiving_bay");
  await useObject(page, "street_bar", "use");
  await expect
    .poll(async () => (await ledger(page)).streetBar, { timeout: 12000 })
    .toBe("drawn");
  await cross(page, "C05", "churchyard");
  await cross(page, "C05", "receiving_bay");
  await page.locator("#portal").click();
  await expect.poll(async () => (await ledger(page)).space).toBe("town_square");
  expect((await ledger(page)).scroll).toBe("spent");
});

test("inspect the isolated gate memory and return to town", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Inspector", exact: true }).click();
  await page.locator("#frame-picker").selectOption("gate_memory");
  await page.locator("#show-frame").click();
  await expect.poll(async () => (await ledger(page)).space).toBe("gate_memory");
  await page.getByRole("button", { name: "Inspector", exact: true }).click();
  await page.locator("#restart").click();
  await expect.poll(async () => (await ledger(page)).space).toBe("town_square");
});
