import { describe, expect, it } from "vitest";

import { CHAPTERS, doneAt, PIECES, placeOf, settled } from "./story";

const at = (n: number, t: number) => placeOf(n, t, { x: 0, y: 0, z: 0, out: 0, state: 0 });

describe("story", () => {
  it("keeps every piece behind the goal until the goal becomes work", () => {
    for (let n = 0; n < PIECES; n++) {
      expect(at(n, settled(0)).out).toBe(0);
      expect(at(n, settled(1)).out).toBe(1);
    }
  });

  it("ends with four of the six pieces done, as the first screen says", () => {
    expect(doneAt(settled(1))).toBe(0);
    expect(doneAt(CHAPTERS)).toBeCloseTo(4);
  });

  it("never puts two pieces in one place when the board rests", () => {
    const places = Array.from({ length: PIECES }, (_, n) => at(n, CHAPTERS)).map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`);
    expect(new Set(places).size).toBe(PIECES);
  });
});
