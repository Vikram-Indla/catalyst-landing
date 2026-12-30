import { turnedAt, typedAt, versionAt } from "@/features/story/logic/hubs/folio";

it("types the question, goes back a few versions and turns the page", () => {
  expect(typedAt("Why?", 1)).toBe("");
  expect(typedAt("Why?", 1.4)).toBe("Why?");
  expect([4, 4.6, 5].map(versionAt)).toEqual([3, 0, 3]);
  expect([5, 6].map(turnedAt)).toEqual([0, 1]);
});
