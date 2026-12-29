import { restOf } from "@/features/story/logic/steps";
import { Thread } from "@/features/story/scene/work/thread";

import { play, shownIn } from "../play";

it("ties a piece to the goal until the piece goes to the board", async () => {
  const { root, at } = await play(<Thread n={3} />);
  const seen: number[] = [];
  for (const step of [3, 4, 5]) {
    await at(restOf(step));
    seen.push(shownIn(root));
  }
  expect(seen).toEqual([0, 1, 0]);
});
