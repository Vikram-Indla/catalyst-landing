import { flat } from "@/features/story/scene/kit/palette";
import { Trend } from "@/features/story/scene/strategy/trend";

import { play, shownWith } from "../play";

it("takes the colour of how its card stands", async () => {
  const { root, at } = await play(
    <Trend heights={[1, 4, 2]} tone={(t) => (t > 1 ? "green" : "mute")} />,
  );
  await at(0);
  expect(shownWith(root, flat("mute"))).toHaveLength(1);
  await at(2);
  expect(shownWith(root, flat("green"))).toHaveLength(1);
});
