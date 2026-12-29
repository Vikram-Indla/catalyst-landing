import { afterEach, vi } from "vitest";

import { isDark, setTheme, subscribeTheme } from "@/shared/functions/theme/theme";

import { matchOnly } from "../../fixtures/show";

const { dataset } = document.documentElement;

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  delete dataset.theme;
  delete dataset.themeKept;
});

it("follows the computer until the visitor chooses", () => {
  const media = matchOnly("dark");
  expect(isDark()).toBe(true);
  setTheme("light");
  expect(isDark()).toBe(false);
  media.restore();
});

it("keeps the choice on this device and tells who listens", () => {
  const notify = vi.fn();
  const stop = subscribeTheme(notify);
  setTheme("dark");
  expect(localStorage.getItem("catalyst-theme")).toBe("dark");
  expect(notify).toHaveBeenCalledOnce();
  stop();
  setTheme("light");
  expect(notify).toHaveBeenCalledOnce();
});

it("still changes the page where storage is blocked", () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  setTheme("dark");
  expect(isDark()).toBe(true);
  expect(dataset.themeKept).toBe("false");
});
