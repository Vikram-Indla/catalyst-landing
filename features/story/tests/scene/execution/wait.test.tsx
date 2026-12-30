import { strataTime } from "@/features/story/logic/steps";
import { Wait } from "@/features/story/scene/execution/wait";
import { flat } from "@/features/story/scene/kit/palette";

import { play, shownIn, shownWith } from "../play";

it("is red while a project waits, calm after the fix, and then gone", async () => {
  const { root, at } = await play(<Wait n={2} />);
  await at(strataTime.restOf(5));
  expect(shownWith(root, flat("red"))).toHaveLength(1);
  await at(4.25);
  expect(shownWith(root, flat("mute"))).toHaveLength(1);
  await at(strataTime.restOf(6));
  expect(shownIn(root)).toBe(0);
});
