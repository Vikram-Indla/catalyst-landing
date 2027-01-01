import { glideThrough } from "@/features/story/logic/glidepath";

const way = [
  [1, 0],
  [2, 10],
  [3, 4],
  [4, 4],
] as const;

it("goes through every mark and waits at both ends", () => {
  expect([0, 1, 2, 3, 4, 9].map((t) => glideThrough(way, t))).toEqual([0, 0, 10, 4, 4, 4]);
});

it("never swings past a mark, and stands still between two equal ones", () => {
  for (let t = 1; t <= 4; t += 0.05) {
    expect(glideThrough(way, t)).toBeGreaterThanOrEqual(0);
    expect(glideThrough(way, t)).toBeLessThanOrEqual(10);
  }
  expect(glideThrough(way, 3.5)).toBeCloseTo(4);
});

it("keeps its pace through a mark on the way", () => {
  const straight = [
    [0, 0],
    [1, 1],
    [2, 2],
  ] as const;
  const pace = glideThrough(straight, 1.01) - glideThrough(straight, 0.99);
  expect(pace).toBeCloseTo(0.02, 3);
});
