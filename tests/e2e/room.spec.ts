import { expect, test, type Page } from "@playwright/test";

function readTile(page: Page) {
  return page.evaluate(() => window.__tmot?.ledger().tile);
}

// Decode the actual composited screenshot so a CSS post-pass and a Canvas
// post-pass can both be checked, including at non-native display sizes.
function inspectFrame(page: Page, png: Buffer) {
  return page.evaluate(
    async (encoded) => {
      const bitmap = await createImageBitmap(
        await (await fetch(encoded)).blob(),
      );
      const ctx = new OffscreenCanvas(160, 90).getContext("2d")!;
      ctx.drawImage(bitmap, 0, 0, 160, 90);
      bitmap.close();
      const { data } = ctx.getImageData(0, 0, 160, 90);
      const brightness = new Set<number>();
      let colored = 0;
      for (let i = 0; i < data.length; i += 4) {
        const red = data[i]!;
        const green = data[i + 1]!;
        const blue = data[i + 2]!;
        if (Math.max(red, green, blue) - Math.min(red, green, blue) > 3)
          colored++;
        brightness.add(Math.floor((red + green + blue) / 24));
      }
      return { colored, tones: brightness.size };
    },
    "data:image/png;base64," + png.toString("base64"),
  );
}

test("click a projected floor tile and read the destination in the ledger", async ({
  page,
}) => {
  await page.goto("/?room=test_room");
  const room = page.locator("canvas#room");
  await expect(room).toBeVisible();
  await expect.poll(() => readTile(page)).toEqual({ x: 2, y: 5 });
  const bounds = await room.boundingBox();
  if (!bounds) throw new Error("Room canvas has no layout bounds");
  // Logical (512,351) is the center of tile (6,5) in the M0 test room.
  await page.mouse.click(
    bounds.x + (512 / 960) * bounds.width,
    bounds.y + (351 / 540) * bounds.height,
  );
  await expect.poll(() => readTile(page)).toEqual({ x: 6, y: 5 });
});

test("capture the room in grayscale at play size", async ({
  page,
}, testInfo) => {
  await page.goto("/?room=test_room");
  const room = page.locator("canvas#room");
  const inspector = page.getByRole("button", {
    name: "Inspector",
    exact: true,
  });
  await expect.poll(() => readTile(page)).toEqual({ x: 2, y: 5 });
  const colorFrame = await inspectFrame(page, await room.screenshot());
  expect(colorFrame.colored).toBeGreaterThan(100);

  await inspector.click();
  await page.getByRole("checkbox", { name: "Grayscale", exact: true }).check();
  await inspector.click();
  const frame = await room.screenshot();
  const pixels = await inspectFrame(page, frame);
  expect(pixels.colored).toBe(0);
  expect(pixels.tones).toBeGreaterThan(5);
  await testInfo.attach("M0 room in grayscale", {
    body: frame,
    contentType: "image/png",
  });
});
