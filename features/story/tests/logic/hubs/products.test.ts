import { deliveredAt, pile, placeOf, scores } from "@/features/story/logic/hubs/products";

it("ends in the order of the scores", () => {
  expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  expect(new Set(pile).size).toBe(scores.length);
});

it("moves all but the first back by one for the new law", () => {
  expect([0, 1, 2, 3].map((request) => placeOf(request, true))).toEqual([0, 2, 3, 4]);
  expect(placeOf(2, false)).toBe(2);
  expect(deliveredAt(1)).toBeGreaterThan(deliveredAt(0));
});
