import { stageAt, votes, votesAt } from "@/features/story/logic/hubs/ideas";

it("counts the votes, then those of the repeats", () => {
  expect(votes.reduce((sum, count) => sum + count, 0)).toBe(46);
  expect([1, 2, 3].map((t) => Math.round(votesAt(t)))).toEqual([0, 46, 61]);
});

it("reaches the last stage before its step ends", () => {
  expect([4, 4.7].map((t) => Math.round(stageAt(t)))).toEqual([0, 3]);
});
