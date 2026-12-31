import { masts } from "@/features/story/logic/sectors/telecom";
import { solid } from "@/features/story/scene/kit/palette";
import { Mast } from "@/features/story/scene/sectors/telecom/mast";

import { play, shownWith } from "../../play";

it("waits at first and is on air in the end", async () => {
  const waiting = masts.find(({ wait }) => wait?.group === 0) ?? { n: 0 };
  const { root, at } = await play(<Mast place={waiting} />);
  await at(0.4);
  expect(shownWith(root, solid("amber"))).toHaveLength(1);
  await at(5.9);
  expect(shownWith(root, solid("green"))).toHaveLength(1);
});
