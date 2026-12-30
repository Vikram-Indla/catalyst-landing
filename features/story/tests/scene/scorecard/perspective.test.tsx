import { strataTime } from "@/features/story/logic/steps";
import { Perspective } from "@/features/story/scene/scorecard/perspective";

import { play } from "../play";

it("swaps a score of its own kind for one like the rest", async () => {
  const { root, at, written } = await play(<Perspective n={1} />);
  await at(strataTime.restOf(11), 1);
  expect(Math.abs(root.children[0]?.rotation.z ?? 0)).toBeGreaterThan(0.1);
  expect(written()).toContain("4.1 / 5");
  expect(written()).not.toContain("Weight 25%");
  await at(strataTime.restOf(13), 1);
  expect(root.children[0]?.rotation.z).toBeCloseTo(0);
  expect(written()).toEqual(expect.arrayContaining(["Weight 25%", "60"]));
});
