import { defineConfig, devices, type Project } from "@playwright/test";

import breakpoints from "./packages/design-system/src/tokens/breakpoints.json" with { type: "json" };

const port = 3410;
const origin = `http://localhost:${port}`;
const behaviour = ["desktop-light-ltr", "phone-light-rtl"];

const projects: Project[] = [];
for (const [device, viewport] of Object.entries(breakpoints.viewports)) {
  for (const colorScheme of ["light", "dark"] as const) {
    for (const direction of ["ltr", "rtl"] as const) {
      const name = `${device}-${colorScheme}-${direction}`;
      projects.push({
        name,
        testMatch: behaviour.includes(name) ? "**/*.spec.ts" : "every/*.spec.ts",
        metadata: { locale: direction === "rtl" ? "ar" : "en" },
        use: {
          ...devices["Desktop Chrome"],
          viewport,
          colorScheme,
          hasTouch: device !== "desktop",
          isMobile: device === "phone",
        },
      });
    }
  }
}

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: 0,
  workers: 4,
  reporter: [["list"]],
  use: {
    baseURL: origin,
    channel: "chrome",
    actionTimeout: 10_000,
    trace: "retain-on-failure",
    launchOptions: {
      args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
    },
  },
  projects,
  webServer: {
    command: `npx next start -p ${port}`,
    env: { SIGN_IN_URL: "https://app.example.com/sign-in" },
    url: `${origin}/en`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
