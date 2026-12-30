import { checks, cover, passedAt, runs } from "@/features/story/logic/hubs/tests";

it("counts the same checks everywhere", () => {
  expect(cover.reduce((sum, count) => sum + count, 0)).toBe(checks.first);
  expect(runs.at(-1)).toBe(checks.first);
  expect([0, 6].map(passedAt)).toEqual([95, 100]);
});
