import { strataTime } from "@/features/story/logic/steps";
import { Goal } from "@/features/story/scene/goal/goal";

import { play, shownIn } from "../play";

it("stays from the second chapter to the end, and counts down to the target", async () => {
  const { root, at, written } = await play(<Goal />);
  await at(strataTime.restOf(1));
  expect(shownIn(root)).toBe(0);
  for (const step of [3, 9, 16]) {
    await at(strataTime.restOf(step));
    expect(shownIn(root)).toBeGreaterThan(5);
  }
  expect(written()).toEqual(
    expect.arrayContaining(["Answer requests in 10 days", "30", "10", "Off track", "On track"]),
  );
});
