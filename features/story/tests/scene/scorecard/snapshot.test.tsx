import { strataTime } from "@/features/story/logic/steps";
import { Snapshot } from "@/features/story/scene/scorecard/snapshot";

import { play, shownIn } from "../play";

it("is set down when its quarter ends", async () => {
  const { root, at, written } = await play(<Snapshot n={2} />);
  await at(strataTime.restOf(13));
  expect(shownIn(root)).toBe(0);
  await at(strataTime.restOf(14));
  expect(shownIn(root)).toBe(4);
  expect(written()).toEqual(expect.arrayContaining(["Q3", "78"]));
});
