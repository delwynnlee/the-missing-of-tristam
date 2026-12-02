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
    "Carrier · Footstep on stone",
  );
  await inspector.getByRole("checkbox", { name: "Speaker names" }).uncheck();
  await expect(inspector.getByRole("listitem").first()).not.toContainText(
    "Carrier",
  );
  expect(await page.evaluate(() => "__tmot" in window)).toBe(false);
  expect(errors).toEqual([]);
});
