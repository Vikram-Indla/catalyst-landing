import { describe, expect, it } from "vitest";

import { anim, BEATS, BEFORE, settled, STATION } from "./story";

describe("story timing", () => {
  it("holds every module on its problem first, and has the answer finished before the camera leaves", () => {
    for (let beat = 1; beat < BEATS; beat++) {
      expect(anim(beat, beat + BEFORE)).toBe(0);
      expect(anim(beat, settled(beat))).toBe(1);
    }
    expect(STATION).toHaveLength(BEATS);
  });
});
