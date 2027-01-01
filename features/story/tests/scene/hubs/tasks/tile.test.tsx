import { solid } from "@/features/story/scene/kit/palette";
import { Tile } from "@/features/story/scene/hubs/tasks/tile";

import { play, shownWith } from "../../play";

it("is late at first and done in the end", async () => {
  const { root, at } = await play(<Tile n={3} name="Visitor list" />);
  await at(0.4);
  expect(shownWith(root, solid("red"))).toHaveLength(1);
  await at(5.9);
  expect(shownWith(root, solid("green"))).toHaveLength(1);
});
