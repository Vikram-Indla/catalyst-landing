import { chart, spotOf, stopAt } from "@/features/story/scene/hubs/ideas/places";

it("puts the middle of both scales in the middle of the chart", () => {
  expect(spotOf([0.5, 0.5])).toEqual({ x: chart.x, y: chart.y });
  expect(spotOf([1, 1]).x - spotOf([0, 0]).x).toBeCloseTo(chart.wide);
  expect(stopAt(0)).toBeCloseTo(-stopAt(3));
});
