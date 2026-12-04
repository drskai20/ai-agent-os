import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  use: { baseURL: "http://localhost:3100" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  // Tests run against a real production build.
  webServer: { command: "pnpm build && pnpm exec next start -p 3100", url: "http://localhost:3100", timeout: 180000, reuseExistingServer: false },
});
