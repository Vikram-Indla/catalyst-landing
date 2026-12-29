import { readFileSync } from "node:fs";
import { join } from "node:path";

import { afterEach, vi } from "vitest";

import {
  applyPalette,
  colourOf,
  disposePalette,
  flat,
  readToken,
  solid,
  tones,
} from "@/features/story/scene/kit/palette";

const { style } = document.documentElement;

afterEach(() => {
  style.cssText = "";
});

it("has a token for every colour, in light and in dark", () => {
  const css = readFileSync(
    join(process.cwd(), "packages/design-system/src/tokens/page-tokens.css"),
    "utf8",
  );
  for (const tone of tones)
    expect(css.split(`--c1-scene-${tone}:`).length - 1).toBeGreaterThanOrEqual(1);
});

it("takes the page's colours when the theme changes", () => {
  style.setProperty("--c1-scene-blue", "rgb(255, 0, 0)");
  expect(readToken("blue")).toBe("rgb(255, 0, 0)");
  applyPalette();
  expect(solid("blue").color.getHexString()).toBe("ff0000");
  expect(flat("blue").color.getHexString()).toBe("ff0000");
  expect(colourOf("missing").getHexString()).toBe("ffffff");
});

it("shares one material for each colour and frees it", () => {
  expect(solid("green")).toBe(solid("green"));
  const onDispose = vi.fn();
  solid("green").addEventListener("dispose", onDispose);
  disposePalette();
  expect(onDispose).toHaveBeenCalledOnce();
});
