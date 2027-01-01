import { strataTime } from "@/features/story/logic/steps";
import { flat } from "@/features/story/scene/kit/palette";
import { MapCard } from "@/features/story/scene/strategy/map-card";

import { play, shownIn, shownWith } from "../play";

it.each([true, false])("falls from the mess into its place (narrow: %s)", async (isNarrow) => {
  const { root, at, written } = await play(<MapCard n={3} />, { isNarrow });
  const [card] = root.children;
  await at(strataTime.restOf(0), 3);
  expect(Math.abs(card?.rotation.z ?? 0)).toBeGreaterThan(0.1);
  await at(strataTime.restOf(1));
  expect(card?.rotation.z).toBeCloseTo(0);
  expect(written()).toEqual(expect.arrayContaining(["Open accounts by phone", "40%", "At risk"]));
  await at(2.3);
  expect(shownIn(root)).toBe(0);
});

it("has no known status while it is one loose file of eight", async () => {
  const { root, at } = await play(<MapCard n={5} />);
  await at(strataTime.restOf(0));
  expect(shownWith(root, flat("mute"))).toHaveLength(1);
  expect(shownWith(root, flat("red"))).toHaveLength(0);
  await at(strataTime.restOf(1));
  expect(shownWith(root, flat("red"))).toHaveLength(1);
});

it("turns over into the goal when it is the one in trouble", async () => {
  const { root, at } = await play(<MapCard n={2} />);
  await at(1.97);
  expect(shownIn(root)).toBeGreaterThan(0);
  expect(root.children[0]?.rotation.x).toBeGreaterThan(0);
  await at(2.14);
  expect(shownIn(root)).toBe(0);
});
