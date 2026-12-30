import { finishedAt, inSprint, laneAt, work } from "@/features/story/logic/hubs/projects";

it("has eight pieces, of which five fit the sprint", () => {
  expect(work).toHaveLength(8);
  expect(inSprint).toBe(5);
  expect([5, 5.9].map(finishedAt)).toEqual([0, 8]);
});

it("moves the cards on from lane to lane", () => {
  expect([0, 1, 2, 3, 4].map((piece) => Math.round(laneAt(piece, 3.9)))).toEqual([2, 2, 1, 0, 0]);
});
