import { restOf } from "@/features/story/logic/steps";
import { flat } from "@/features/story/scene/kit/palette";
import { Incident } from "@/features/story/scene/live/incident";

import { play, shownIn, shownWith } from "../play";

it("turns red with the slow payments and says how much time is left", async () => {
  const { root, at, written } = await play(<Incident />);
  await at(7);
  expect(shownWith(root, flat("red"))).toHaveLength(0);
  await at(restOf(10));
  expect(shownWith(root, flat("red"))).toHaveLength(1);
  await at(restOf(11));
  expect(written()).toContain("22");
  await at(9);
  expect(shownIn(root)).toBe(0);
});
