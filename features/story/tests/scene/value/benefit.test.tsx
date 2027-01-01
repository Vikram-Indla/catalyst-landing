import { strataTime } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Benefit } from "@/features/story/scene/value/benefit";

import { play, shownWith } from "../play";

it("gets its target line and its status when it is measured", async () => {
  const { root, at, written } = await play(<Benefit n={1} />);
  await at(strataTime.restOf(9));
  expect(shownWith(root, solid("green"))).toHaveLength(0);
  await at(strataTime.restOf(10));
  expect(shownWith(root, solid("green"))).toHaveLength(9);
  expect(written()).toEqual(expect.arrayContaining(["Accounts by phone", "At risk"]));
});
