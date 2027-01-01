import { strataTime } from "@/features/story/logic/steps";
import { Execution } from "@/features/story/scene/execution/execution";

import { play, shownIn } from "../play";

it("fills the stage for its own chapter only", async () => {
  const { root, at, written } = await play(<Execution />, { isRtl: true });
  const seen: number[] = [];
  for (const step of [2, 3, 5, 7]) {
    await at(strataTime.restOf(step));
    seen.push(shownIn(root));
  }
  expect(seen[0]).toBe(0);
  expect(seen[2]).toBeGreaterThan(seen[1] ?? 0);
  expect(seen[3]).toBe(0);
  expect(written()).toContain("متأخر ٤٥ يوماً");
});
