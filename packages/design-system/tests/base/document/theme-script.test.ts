import { afterEach, vi } from "vitest";

import { themeScript } from "../../../src/base/document/theme-script";

const { dataset } = document.documentElement;

function run(): void {
  window.eval(themeScript);
}

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  delete dataset.theme;
  delete dataset.themeKept;
});

it("puts back a theme that was chosen before", () => {
  localStorage.setItem("catalyst-theme", "dark");
  run();
  expect(dataset.theme).toBe("dark");
});

it("leaves the computer's theme when nothing valid was kept", () => {
  localStorage.setItem("catalyst-theme", "purple");
  run();
  expect(dataset.theme).toBeUndefined();
});

it("does not break the page where storage is blocked", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  run();
  expect(dataset.themeKept).toBe("false");
});
