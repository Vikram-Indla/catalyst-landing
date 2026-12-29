import {
  arrivedAt,
  ideaLift,
  ideaRow,
  rowY,
  scoreGrown,
  scores,
} from "@/features/story/logic/ideas";
import { restOf } from "@/features/story/logic/steps";
import { range } from "@/shared/functions/list/list";

const all = range(scores.length);

it("shows the ideas as they came, then from the best score down", () => {
  expect(all.map((n) => ideaRow(n, restOf(2)))).toEqual(all.map(arrivedAt));
  expect(all.map((n) => ideaRow(n, restOf(3)))).toEqual(all);
  expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  expect(new Set(all.map(arrivedAt)).size).toBe(scores.length);
});

it("lifts a card only while it changes places", () => {
  expect(ideaLift(4, restOf(2))).toBe(0);
  expect(ideaLift(4, 2.57)).toBeGreaterThan(0);
  expect(rowY(0)).toBeGreaterThan(rowY(1));
});

it("grows every score before the ideas are sorted, and takes them away after", () => {
  for (const n of all) {
    expect(scoreGrown(n, 2)).toBe(0);
    expect(scoreGrown(n, restOf(2))).toBeCloseTo(1);
    expect(scoreGrown(n, 3)).toBe(0);
  }
});
