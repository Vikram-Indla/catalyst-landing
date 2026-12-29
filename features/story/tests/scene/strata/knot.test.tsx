import { Knot } from "@/features/story/scene/strata/knot";
import { range } from "@/shared/functions/list/list";

import { meshesOf, play, shownIn } from "../play";

it("pulls straight as the cards find their places", async () => {
  const { root, at } = await play(<Knot />);
  const spread = () => {
    const points = meshesOf(root)[0]?.geometry.getAttribute("position");
    const across = range(points?.count ?? 0).map((index) => points?.getX(index) ?? 0);
    return Math.max(...across) - Math.min(...across);
  };
  await at(0.5);
  expect(spread()).toBeGreaterThan(4);
  await at(1.5);
  expect(spread()).toBeLessThan(0.1);
});

it("stays away on a phone, where it would cross the words", async () => {
  const { root, at } = await play(<Knot />, { isNarrow: true });
  await at(0.5);
  expect(shownIn(root)).toBe(0);
});
