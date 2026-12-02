import { defineConfig } from "@playwright/test";

const testRoomUrl = "http://127.0.0.1:4173";
const releaseRoomUrl = "http://127.0.0.1:4174";

export default defineConfig({
  testDir: "./tests/e2e",
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    browserName: "chromium",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
    launchOptions: {
      args: ["--mute-audio"],
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    },
  },
  projects: [
    {
      name: "test-room",
      testMatch: "room.spec.ts",
      use: { baseURL: testRoomUrl },
    },
    {
      name: "release",
      testMatch: "release.spec.ts",
      use: { baseURL: releaseRoomUrl },
    },
  ],
  webServer: [
    {
      command:
        "npm run dev -- --mode test --host 127.0.0.1 --port 4173 --strictPort",
      url: testRoomUrl,
      reuseExistingServer: false,
    },
    {
      command:
        "npm run build && npm run preview -- --host 127.0.0.1 --port 4174 --strictPort",
      url: releaseRoomUrl,
      reuseExistingServer: false,
    },
  ],
});
