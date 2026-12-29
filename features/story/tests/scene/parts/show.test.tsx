import { Show } from "@/features/story/scene/parts/show";
import { Slab } from "@/features/story/scene/parts/slab";

import { play, shownIn } from "../play";

it("is there only between its two moments", async () => {
  const { root, at } = await play(
    <Show from={2} to={3}>
      <Slab size={[1, 1, 0.1]} />
    </Show>,
  );
  const seen: number[] = [];
  for (const t of [1, 2.5, 4]) {
    await at(t);
    seen.push(shownIn(root));
  }
  expect(seen).toEqual([0, 1, 0]);
});
