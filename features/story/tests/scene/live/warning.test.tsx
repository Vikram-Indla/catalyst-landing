import { restOf } from "@/features/story/logic/steps";
import { Warning } from "@/features/story/scene/live/warning";

import { play, shownIn } from "../play";

it("lands with the first bad reading and leaves when the fix holds", async () => {
  const { root, at } = await play(<Warning />);
  const seen: boolean[] = [];
  for (const t of [7, restOf(10), restOf(11)]) {
    await at(t, 4);
    seen.push(shownIn(root) > 0);
  }
  expect(seen).toEqual([false, true, false]);
});
