import { Chapter } from "@/features/story/scene/parts/chapter";
import { Slab } from "@/features/story/scene/parts/slab";

import { play, shownIn } from "../play";

it("is there only while its chapter is told", async () => {
  const { root, at } = await play(
    <Chapter from={2} to={3}>
      <Slab size={[1, 1, 0.1]} />
    </Chapter>,
  );
  const seen: number[] = [];
  for (const t of [1, 2.5, 3.1, 4]) {
    await at(t);
    seen.push(shownIn(root));
  }
  expect(seen).toEqual([0, 1, 1, 0]);
});
