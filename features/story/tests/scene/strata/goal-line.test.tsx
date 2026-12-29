import { goalAt, measureSpot } from "@/features/story/logic/measures";
import { GoalLine } from "@/features/story/scene/strata/goal-line";

import { meshesOf, play, shownIn } from "../play";

it("is not there before Catalyst, then meets the page and the goal", async () => {
  const { root, at } = await play(<GoalLine />);
  const foot = () => {
    const points = meshesOf(root)[0]?.geometry.getAttribute("position");
    return points?.getY(points.count - 1) ?? 0;
  };
  await at(0.5);
  expect(shownIn(root)).toBe(0);
  await at(1.5);
  expect(shownIn(root)).toBe(1);
  expect(foot()).toBeLessThan(measureSpot(1, false).y + 0.65);
  await at(3);
  expect(foot()).toBeLessThan(goalAt(3, false).y + 0.5);
});

it("stays away on a phone, where it would cross the words", async () => {
  const { root, at } = await play(<GoalLine />, { isNarrow: true });
  await at(3);
  expect(shownIn(root)).toBe(0);
});
