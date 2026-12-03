import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";

const frames = [
  ["F1", "second-cup", "pepins"],
  ["F2", "squeeze", "public_stair"],
  ["F3", "two-replies", "chapel_landing"],
  ["F4", "six-jars", "chapel_landing"],
  ["F5", "ride", "lift_shaft"],
  ["F6", "chalk-on-the-mug", "ogdens"],
] as const;

// Keep the authored 1x surface and HUD together, independent of the outer
// page's spacing in development, CI and the deployed playtest.
test.use({ deviceScaleFactor: 1, viewport: { width: 1280, height: 800 } });

for (const [frame, name, space] of frames) {
  test(`capture ${frame} ${name} at 960×540`, async ({ page }, info) => {
    // Fix the game's rAF clock so the cloth, dust, and actor pose are sampled
    // on the same simulation tick each time the authored frames are regenerated.
    await page.clock.install({ time: new Date("2026-01-01T12:00:00Z") });
    await page.clock.pauseAt(new Date("2026-01-01T12:01:00Z"));
    await page.goto("/");
    await page.clock.runFor(50);
    await page.addStyleTag({
      content: `
      .stage {
        position: fixed !important; inset: 0 auto auto 0 !important;
        width: 960px !important; height: 540px !important;
        margin: 0 !important; border: 0 !important; z-index: 100 !important;
      }
    `,
    });
    await page.evaluate((frame) => {
      void window.__tmot!.stage(frame);
    }, frame);
    await page.clock.runFor(100);
    await expect
      .poll(() => page.evaluate(() => window.__tmot!.ledger().space))
      .toBe(space);
    if (frame === "F3") {
      await page.locator("#call").dispatchEvent("click");
      await page.evaluate(() =>
        window.__tmot!.runUntil((event) => event.cue === "stair_copy", 240),
      );
      await expect(page.locator("#caption")).toHaveText(
        "Whistle through chapel door Same whistle, from stair",
      );
    }
    await page.mouse.move(1100, 700);
    const stage = page.locator(".stage");
    const bounds = await stage.boundingBox();
    expect([bounds?.width, bounds?.height]).toEqual([960, 540]);
    const file = `${frame}-${name}.png`;
    const png = await page.screenshot({
      clip: { x: 0, y: 0, width: 960, height: 540 },
    });
    await info.attach(file, { body: png, contentType: "image/png" });
    if (process.env.WRITE_GREYBOX_FRAMES === "1") {
      const directory = resolve("review/frames/greybox");
      await mkdir(directory, { recursive: true });
      await writeFile(resolve(directory, file), png);
    }
  });
}
