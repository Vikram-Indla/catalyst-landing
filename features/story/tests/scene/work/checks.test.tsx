import { restOf } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Checks } from "@/features/story/scene/work/checks";

import { play, shownWith } from "../play";

it("shows the three failed checks in red until they are fixed", async () => {
  const { root, at, written } = await play(<Checks />);
  await at(restOf(7));
  expect(written()).toEqual(expect.arrayContaining(["117", "/ 120 checks passed"]));
  expect(shownWith(root, solid("red"))).toHaveLength(1);
  await at(5.85);
  expect(written()).toContain("120");
  expect(shownWith(root, solid("red"))).toHaveLength(0);
});
