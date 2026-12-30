import { strataTime } from "@/features/story/logic/steps";
import { Tie } from "@/features/story/scene/everyday/tie";

import { play, shownIn } from "../play";

it.each([0, 4])("ties hub %s to what is above it", async (n) => {
  const { root, at } = await play(<Tie n={n} />);
  await at(strataTime.restOf(14));
  expect(shownIn(root)).toBe(0);
  await at(strataTime.restOf(15));
  expect(shownIn(root)).toBe(1);
});
