import { moodAt } from "@/features/story/logic/robot";
import { story } from "@/features/story/logic/state";
import { Head } from "@/features/story/scene/robot/head";

import { play, shownIn } from "../play";

it("always shows one pair of eyes, and turns to the mouse", async () => {
  const { root, at } = await play(
    <Head mood={(t, seconds) => moodAt({ work: 0, glad: t }, seconds)} />,
  );
  await at(0, 1);
  const calm = shownIn(root);
  story.pointerX = 1;
  await at(1, 2);
  expect(shownIn(root)).toBe(calm);
  expect(root.children.some(({ rotation }) => rotation.y > 0)).toBe(true);
});
