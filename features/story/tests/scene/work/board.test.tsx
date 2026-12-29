import { restOf } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Board } from "@/features/story/scene/work/board";

import { play, shownWith } from "../play";

it.each([true, false])("rises with three lanes and goes again (narrow: %s)", async (isNarrow) => {
  const { root, at, written } = await play(<Board />, { isNarrow });
  await at(restOf(5));
  expect(shownWith(root, solid("lane"))).toHaveLength(3);
  expect(written()).toEqual(expect.arrayContaining(["To do", "In progress", "Done"]));
  await at(restOf(6));
  expect(shownWith(root, solid("lane"))).toHaveLength(0);
});
