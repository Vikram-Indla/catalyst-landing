import { solid } from "@/features/story/scene/kit/palette";
import { Dial } from "@/features/story/scene/parts/dial";

import { play, shownWith } from "../play";

it("fills over its track in the colour of the moment", async () => {
  const { root, at, leave } = await play(
    <Dial radius={1} share={(t) => t} tone={(t) => (t < 0.5 ? "amber" : "green")} />,
  );
  await at(0);
  expect(shownWith(root, solid("frame"))).toHaveLength(1);
  expect(shownWith(root, solid("amber"))).toHaveLength(0);
  await at(0.8);
  expect(shownWith(root, solid("green"))).toHaveLength(3);
  await leave();
});
