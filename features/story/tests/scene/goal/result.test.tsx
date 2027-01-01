import { strataTime } from "@/features/story/logic/steps";
import { Result } from "@/features/story/scene/goal/result";
import { solid } from "@/features/story/scene/kit/palette";

import { play, shownIn, shownWith } from "../play";

it("draws eight months, the last one in the colour of the target", async () => {
  const { root, at, written } = await play(<Result />);
  await at(strataTime.restOf(15));
  expect(shownIn(root)).toBe(0);
  await at(strataTime.restOf(16));
  expect(shownWith(root, solid("blue"))).toHaveLength(7);
  expect(shownWith(root, solid("green"))).toHaveLength(33);
  expect(written()).toEqual(expect.arrayContaining(["30", "17", "10", "Jan", "Aug"]));
});
