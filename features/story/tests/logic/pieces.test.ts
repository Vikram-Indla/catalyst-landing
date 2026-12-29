import { doneAt, newPlace, placeOf } from "@/features/story/logic/pieces";
import { pieceCount, restOf } from "@/features/story/logic/steps";
import { range } from "@/shared/functions/list/list";

const pieces = range(pieceCount);

it("agrees with the first screen: four of six done on the board, all six before the test", () => {
  expect(doneAt(restOf(4))).toBe(0);
  expect(doneAt(restOf(5))).toBeCloseTo(4);
  expect(doneAt(restOf(6))).toBeCloseTo(pieceCount);
});

it.each([2, 3, 4, 5, 6, 7])("gives each piece a place of its own at rest %i", (step) => {
  const places = pieces.map((n) => placeOf(n, restOf(step), newPlace()));
  const spots = places.map(({ x, y }) => `${Math.round(x * 100)}|${Math.round(y * 100)}`);
  expect(new Set(spots).size).toBe(pieceCount);
  for (const { out } of places) expect(out).toBe(1);
});

it("turns every piece once in the test and the weak one twice", () => {
  const flips = pieces.map((n) => placeOf(n, 5.9, newPlace()).flip);
  expect(flips).toEqual([1, 1, 2, 1, 1, 1]);
});

it("takes the pieces back into the goal, the weak one last", () => {
  const outAt = (t: number) => pieces.map((n) => placeOf(n, t, newPlace()).out);
  expect(outAt(2)).toEqual([0, 0, 0, 0, 0, 0]);
  expect(outAt(7.4)).toEqual([0, 0, 1, 0, 0, 0]);
  expect(outAt(8.2)).toEqual([0, 0, 0, 0, 0, 0]);
});
