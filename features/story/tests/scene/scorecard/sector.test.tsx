import { strataTime } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Sector } from "@/features/story/scene/scorecard/sector";

import { play, shownIn, shownWith } from "../play";

it("fills its part of the ring in the colour of its score", async () => {
  const { root, at } = await play(<Sector n={2} />);
  await at(strataTime.restOf(11));
  expect(shownIn(root)).toBe(0);
  await at(strataTime.restOf(13));
  expect(shownWith(root, solid("frame"))).toHaveLength(3);
  expect(shownWith(root, solid("red"))).toHaveLength(3);
  await at(strataTime.restOf(14));
  expect(shownWith(root, solid("amber"))).toHaveLength(3);
});
