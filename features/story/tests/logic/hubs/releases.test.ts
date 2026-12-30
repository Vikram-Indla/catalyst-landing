import {
  failure,
  isFailing,
  minutes,
  ranAt,
  startOf,
  sumOf,
} from "@/features/story/logic/hubs/releases";

it("adds up to the minutes the words speak of", () => {
  expect(sumOf(minutes.planned)).toBe(70);
  expect(sumOf(minutes.actual)).toBe(84);
  expect(startOf(2, minutes.planned)).toBe(20);
});

it("fails in the fourth step, goes back and runs again", () => {
  const { step, after } = failure;
  expect(isFailing(4.5)).toBe(true);
  expect(ranAt(step, 4.45)).toBeCloseTo(after, 0);
  expect(ranAt(step, 5.9)).toBeCloseTo(31);
  expect(ranAt(0, 5)).toBe(15);
  expect(ranAt(5, 5.9)).toBeCloseTo(9);
});
