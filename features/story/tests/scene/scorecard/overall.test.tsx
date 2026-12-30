import { strataTime } from "@/features/story/logic/steps";
import { Overall } from "@/features/story/scene/scorecard/overall";

import { play, shownIn } from "../play";

it("counts from 64 to 78 once there is a ring", async () => {
  const { root, at, written } = await play(<Overall />);
  await at(strataTime.restOf(11));
  expect(shownIn(root)).toBe(0);
  for (const step of [13, 14]) await at(strataTime.restOf(step));
  expect(written()).toEqual(expect.arrayContaining(["Overall score", "64", "78"]));
});
