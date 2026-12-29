import { Ribbon, through } from "@/features/story/scene/kit/ribbon";
import { range } from "@/shared/functions/list/list";

it("lays a line of even width along its course", () => {
  const line = new Ribbon(4, 0.2).lay({ x: (k) => k * 4, y: () => 1 });
  const points = line.geometry.getAttribute("position");
  expect(points.count).toBe(10);
  for (const step of range(5)) {
    expect(points.getX(step * 2)).toBeCloseTo(step);
    expect(points.getY(step * 2) - points.getY(step * 2 + 1)).toBeCloseTo(0.2);
  }
});

it("draws only the part it is asked for, and survives a course that stands still", () => {
  const line = new Ribbon(2, 0.2).lay({ x: (k) => k, y: () => 0, from: 0.5, to: 0.75 });
  const points = line.geometry.getAttribute("position");
  expect([points.getX(0), points.getX(4)]).toEqual([0.5, 0.75]);
  line.lay({ x: () => 1, y: () => 1 });
  expect(Number.isFinite(points.getX(2))).toBe(true);
});

it("passes through every height it is given", () => {
  const height = through([2, 5, 3, 8]);
  expect(height(0)).toBe(2);
  expect(height(1 / 3)).toBeCloseTo(5);
  expect(height(2 / 3)).toBeCloseTo(3);
  expect(height(1)).toBeCloseTo(8, 3);
});
