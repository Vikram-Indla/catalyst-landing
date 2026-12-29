import { acrossOf, rowOf } from "@/features/story/scene/execution/places";

it("puts later months further along and later projects lower", () => {
  expect(acrossOf(1)).toBeGreaterThan(acrossOf(0));
  expect(rowOf(1)).toBeLessThan(rowOf(0));
});
