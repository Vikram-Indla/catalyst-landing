import { afterEach, vi } from "vitest";

import { canDraw3d, qualityFor } from "@/features/story/logic/quality";

afterEach(() => {
  vi.restoreAllMocks();
});

it("asks less of a phone and least of a weak computer", () => {
  expect(qualityFor({ dpr: 3, cores: 8, isTouch: false })).toEqual({
    maxDpr: 1.75,
    hasShadows: true,
  });
  expect(qualityFor({ dpr: 3, cores: 8, isTouch: true })).toEqual({
    maxDpr: 1.5,
    hasShadows: false,
  });
  expect(qualityFor({ dpr: 1, cores: 8, isTouch: false }).maxDpr).toBe(1);
  expect(qualityFor({ dpr: 2, cores: 2, isTouch: false })).toEqual({
    maxDpr: 1,
    hasShadows: false,
  });
});

it("knows when the browser cannot draw in 3D", () => {
  expect(canDraw3d()).toBe(false);
});
