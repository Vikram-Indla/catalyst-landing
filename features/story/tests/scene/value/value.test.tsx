import { strataTime } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Value } from "@/features/story/scene/value/value";

import { play, shownIn, shownWith } from "../play";

it("piles up twelve millions, keeps nine, and adds the two that arrive", async () => {
  const { root, at } = await play(<Value />);
  await at(strataTime.restOf(7));
  expect(shownWith(root, solid("blue"))).toHaveLength(12);
  await at(strataTime.restOf(9));
  expect(shownWith(root, solid("blue"))).toHaveLength(9);
  expect(shownWith(root, solid("amber"))).toHaveLength(0);
  await at(strataTime.restOf(10));
  expect(shownWith(root, solid("blue"))).toHaveLength(9);
  await at(strataTime.restOf(11));
  expect(shownIn(root)).toBe(0);
});
