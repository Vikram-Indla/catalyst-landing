import { strataTime } from "@/features/story/logic/steps";
import { Bars } from "@/features/story/scene/execution/bars";
import { solid } from "@/features/story/scene/kit/palette";

import { play, shownIn, shownWith } from "../play";

it("turns red when late and keeps the first plan under it", async () => {
  const { root, at } = await play(<Bars n={1} />);
  await at(strataTime.restOf(3));
  expect(shownIn(root)).toBe(0);
  await at(strataTime.restOf(5));
  expect(shownWith(root, solid("red"))).toHaveLength(1);
  expect(shownWith(root, solid("mute"))).toHaveLength(1);
  await at(strataTime.restOf(6));
  expect(shownWith(root, solid("blue"))).toHaveLength(1);
});
