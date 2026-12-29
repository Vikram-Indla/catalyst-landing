import { plotOf, wide } from "../../../src/base/product-window/plot";
import { example } from "./example";

const { trend } = example;

it("puts higher values higher and later months further along", () => {
  const { dots, aim } = plotOf(trend, "ltr");
  const way = [...dots, aim];
  const [across, down] = [way.map(({ x }) => x), way.map(({ y }) => y)];
  expect(way.map(({ value }) => value)).toEqual([30, 17, 10]);
  expect([...across].sort((a, b) => a - b)).toEqual(across);
  expect([...down].sort((a, b) => a - b)).toEqual(down);
});

it("mirrors the drawing for a page that reads from right to left", () => {
  const [ltr, rtl] = [plotOf(trend, "ltr"), plotOf(trend, "rtl")];
  ltr.dots.forEach((dot, index) => {
    expect(rtl.dots[index]?.x).toBeCloseTo(wide - dot.x);
    expect(rtl.dots[index]?.y).toBe(dot.y);
  });
});
