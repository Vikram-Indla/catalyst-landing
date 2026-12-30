import { solid } from "@/features/story/scene/kit/palette";
import { Tinted } from "@/features/story/scene/parts/tinted";

import { meshesOf, play } from "../play";

it("changes its colour with the story", async () => {
  const { root, at } = await play(
    <Tinted size={[1, 1, 0.1]} tone={(t) => (t < 1 ? "red" : "green")} />,
  );
  await at(0.5);
  expect(meshesOf(root)[0]?.material).toBe(solid("red"));
  await at(1.5);
  expect(meshesOf(root)[0]?.material).toBe(solid("green"));
});
