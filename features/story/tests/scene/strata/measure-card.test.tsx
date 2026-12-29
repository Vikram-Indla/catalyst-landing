import { restOf } from "@/features/story/logic/steps";
import { flat } from "@/features/story/scene/kit/palette";
import { MeasureCard } from "@/features/story/scene/strata/measure-card";

import { play, shownIn, shownWith } from "../play";

it.each([true, false])("falls from the mess into its place (narrow: %s)", async (isNarrow) => {
  const { root, at, written } = await play(<MeasureCard n={2} />, { isNarrow });
  const [card] = root.children;
  await at(restOf(0), 3);
  expect(Math.abs(card?.rotation.z ?? 0)).toBeGreaterThan(0.1);
  await at(restOf(1));
  expect(card?.rotation.z).toBeCloseTo(0);
  expect(written()).toEqual(expect.arrayContaining(["Savings to date", "42%", "Off track"]));
  await at(2.2);
  expect(shownIn(root)).toBe(0);
});

it("has no known status while it is one loose file of nine", async () => {
  const { root, at } = await play(<MeasureCard n={2} />);
  await at(restOf(0));
  expect(shownWith(root, flat("mute"))).toHaveLength(1);
  expect(shownWith(root, flat("red"))).toHaveLength(0);
  await at(restOf(1));
  expect(shownWith(root, flat("red"))).toHaveLength(1);
});

it("turns over into the goal when it is the worst of them", async () => {
  const { root, at } = await play(<MeasureCard n={0} />);
  await at(1.8);
  expect(shownIn(root)).toBeGreaterThan(0);
  expect(root.children[0]?.rotation.x).toBeGreaterThan(0);
  await at(1.98);
  expect(shownIn(root)).toBe(0);
});
