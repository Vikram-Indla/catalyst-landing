import { restOf } from "@/features/story/logic/steps";
import { Goal } from "@/features/story/scene/goal/goal";

import { play, shownIn } from "../play";

it("stays from the second chapter to the end, and counts down to the target", async () => {
  const { root, at, written } = await play(<Goal />);
  await at(restOf(1));
  expect(shownIn(root)).toBe(0);
  for (const step of [3, 7, 13]) {
    await at(restOf(step));
    expect(shownIn(root)).toBeGreaterThan(5);
  }
  expect(written()).toEqual(
    expect.arrayContaining(["Approve permits in 10 days", "30", "10", "Off track", "On track"]),
  );
});
