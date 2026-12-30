import { along } from "@/features/story/logic/along";

it("goes from one value to the next and stays there until the one after", () => {
  const at = (t: number) => along(t, 1, [1, 5], [3, -2]);
  expect([at(0), at(2), at(9)]).toEqual([1, 5, -2]);
  expect(at(1.2)).toBeGreaterThan(1);
  expect(at(1.2)).toBeLessThan(5);
});
