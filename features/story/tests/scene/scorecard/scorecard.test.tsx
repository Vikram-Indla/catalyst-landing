import { strataTime } from "@/features/story/logic/steps";
import { Scorecard } from "@/features/story/scene/scorecard/scorecard";

import { play, shownIn } from "../play";

it("is there for its own chapter, in both directions", async () => {
  const { root, at, written } = await play(<Scorecard />, { isRtl: true });
  const seen: number[] = [];
  for (const step of [10, 11, 13, 15]) {
    await at(strataTime.restOf(step));
    seen.push(shownIn(root));
  }
  expect(seen[0]).toBe(0);
  expect(seen[2]).toBeGreaterThan(seen[1] ?? 0);
  expect(seen[3]).toBe(0);
  expect(written()).toContain("الابتكار");
});
