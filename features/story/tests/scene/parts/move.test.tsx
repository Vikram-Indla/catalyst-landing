import { Move } from "@/features/story/scene/parts/move";
import { Slab } from "@/features/story/scene/parts/slab";

import { meshesOf, play, shownIn } from "../play";

it.each([false, true])("runs the way the page reads (right to left: %s)", async (isRtl) => {
  const { root, at } = await play(
    <Move pose={(t) => ({ x: 2, y: 1, size: t })}>
      <Slab size={[1, 1, 0.1]} />
    </Move>,
    { isRtl },
  );
  await at(0);
  expect(shownIn(root)).toBe(0);
  await at(0.5);
  expect(shownIn(root)).toBe(1);
  expect(meshesOf(root)[0]?.parent?.position.toArray()).toEqual([isRtl ? -2 : 2, 1, 0]);
});
