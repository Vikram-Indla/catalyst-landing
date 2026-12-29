import { springTo } from "@/features/story/logic/spring";

function follow(steps: number, seconds: number) {
  let state = { value: 0, speed: 0 };
  const way = Array.from({ length: steps }, () => {
    state = springTo(1, state, seconds);
    return state.value;
  });
  return way;
}

it("arrives without passing its target", () => {
  const way = follow(200, 1 / 60);
  expect(way.at(-1)).toBeCloseTo(1, 3);
  expect(Math.max(...way)).toBeLessThanOrEqual(1);
});

it("is at the same place at the same moment on a slow computer", () => {
  expect(follow(60, 1 / 60).at(-1)).toBeCloseTo(follow(10, 1 / 10).at(-1) ?? 0, 6);
});

it("does not leap after a tab was away", () => {
  const start = { value: 0, speed: 0 };
  expect(springTo(1, start, 30)).toEqual(springTo(1, start, 0.25));
});
