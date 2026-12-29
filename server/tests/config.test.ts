import { afterEach, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("works on a local copy without any setting", async () => {
  vi.stubEnv("SIGN_IN_URL", undefined);
  vi.stubEnv("SITE_URL", undefined);
  const { config } = await import("@/server/config");
  expect(config).toEqual({ signInUrl: "/sign-in", siteUrl: "http://localhost:3400" });
});

it("takes the addresses of the host", async () => {
  vi.stubEnv("SIGN_IN_URL", "https://app.example.com/sign-in");
  const { config } = await import("@/server/config");
  expect(config.signInUrl).toBe("https://app.example.com/sign-in");
});
