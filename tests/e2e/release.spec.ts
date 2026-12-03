import { expect, test } from "@playwright/test";

test("the release room reports a footstep without exposing simulation hooks", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const room = page.locator("canvas#room");
  await room.focus();
  await room.press("ArrowRight");
  await page.getByRole("button", { name: "Inspector", exact: true }).click();
  const inspector = page.getByRole("region", { name: "Room inspector" });
  await expect(inspector.getByRole("listitem").first()).toContainText(
    /carrier · Footstep on stone/i,
  );
  await inspector.getByRole("checkbox", { name: "Speaker names" }).uncheck();
  await expect(inspector.getByRole("listitem").first()).not.toContainText(
    /carrier/i,
  );
  expect(await page.evaluate(() => "__tmot" in window)).toBe(false);
  expect(errors).toEqual([]);
});

test("the public listening playtest can be opened directly and tried without test hooks", async ({
  page,
}) => {
  await page.goto("/?playtest=landing");
  const call = page.getByRole("button", { name: "Whistle", exact: true });
  await expect(call).toBeVisible();
  await expect(page.locator("#caption")).not.toContainText(
    "Same whistle, from stair",
  );
  await call.click();
  await expect(page.locator("#caption")).toContainText(
    "Whistle through chapel door",
  );
  await expect(page.locator("#caption")).toContainText(
    "Same whistle, from stair",
  );
  expect(await page.evaluate(() => "__tmot" in window)).toBe(false);
});

test("the unaided listening link runs both replies with source captions off", async ({
  page,
}) => {
  await page.goto("/?playtest=landing&captions=off");
  await expect(page.locator("#captions")).not.toBeChecked();
  await expect(page.locator("#nearby")).not.toHaveAttribute("open");
  await page.getByRole("button", { name: "Whistle", exact: true }).click();
  await expect(page.locator("#mute")).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Inspector", exact: true }).click();
  await expect(page.locator("#sound-log")).toContainText(
    "Same whistle, from stair",
  );
  await expect(page.locator("#sound-log")).toContainText(
    "Whistle through chapel door",
  );
  await expect(page.locator("#caption")).toBeHidden();
  await expect(page.locator("#caption")).toHaveText("");
});
