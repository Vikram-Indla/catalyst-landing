import { restOf } from "@/features/story/logic/steps";
import { flat } from "@/features/story/scene/kit/palette";
import { Link } from "@/features/story/scene/strategy/link";

import { play, shownIn, shownWith } from "../play";

it.each([
  [0, "red"],
  [1, "dim"],
] as const)("joins two cards, then line %s turns %s", async (n, tone) => {
  const { root, at } = await play(<Link n={n} />, { isRtl: true });
  await at(restOf(0));
  expect(shownIn(root)).toBe(0);
  await at(restOf(1));
  expect(shownWith(root, flat("sky"))).toHaveLength(1);
  await at(restOf(2));
  expect(shownWith(root, flat(tone))).toHaveLength(1);
});
