import { restOf } from "@/features/story/logic/steps";
import { Hub } from "@/features/story/scene/everyday/hub";

import { play, shownIn } from "../play";

it("comes up with its figure and leaves before the result", async () => {
  const { root, at, written } = await play(<Hub n={0} />);
  await at(restOf(14));
  expect(shownIn(root)).toBe(0);
  await at(restOf(15));
  expect(shownIn(root)).toBeGreaterThan(5);
  expect(written()).toEqual(expect.arrayContaining(["Projects", "48", "On track"]));
  await at(restOf(16));
  expect(shownIn(root)).toBe(0);
});
