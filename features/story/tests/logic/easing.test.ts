import { arc, clamp01, during, glide, lerp, ramp, span } from "@/features/story/logic/easing";

it("stays between nothing and all", () => {
  expect([clamp01(-1), clamp01(0.4), clamp01(3)]).toEqual([0, 0.4, 1]);
  expect([ramp(1, 2, 4), ramp(3, 2, 4), ramp(9, 2, 4)]).toEqual([0, 0.5, 1]);
});

it("starts and lands exactly, and never turns back on the way", () => {
  expect([glide(0), glide(1)]).toEqual([0, 1]);
  const way = Array.from({ length: 21 }, (_, step) => glide(step / 20));
  expect([...way].sort((a, b) => a - b)).toEqual(way);
  expect([span(1, 2, 3), span(3, 2, 3)]).toEqual([0, 1]);
});

it("mixes two values, rises and falls, and shows a part for a while", () => {
  expect(lerp(10, 20, 0.25)).toBe(12.5);
  expect([arc(0), arc(0.5)]).toEqual([0, 1]);
  expect([during(1, 2, 3), during(2.5, 2, 3), during(4, 2, 3)]).toEqual([0, 1, 0]);
});
