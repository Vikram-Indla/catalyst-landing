import { strataTime } from "@/features/story/logic/steps";
import { Project } from "@/features/story/scene/execution/project";

import { play } from "../play";

it("drifts at an angle, then lies straight in its row", async () => {
  const { root, at, written } = await play(<Project n={1} />);
  const [plate] = root.children;
  await at(strataTime.restOf(3), 2);
  expect(Math.abs(plate?.rotation.z ?? 0)).toBeGreaterThan(0.1);
  await at(strataTime.restOf(5), 2);
  expect(plate?.rotation.z).toBeCloseTo(0);
  expect(plate?.scale.x).toBeCloseTo(1);
  expect(written()).toEqual(expect.arrayContaining(["Landing permit", "On track", "45 days late"]));
});
