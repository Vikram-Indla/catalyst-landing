import { nth } from "@/shared/functions/list/list";
import { millions } from "@/features/story/logic/value";
import { solid } from "@/features/story/scene/kit/palette";
import { Million } from "@/features/story/scene/value/million";

import { play, shownIn, shownWith } from "../play";

it("is marked when another pile holds it, and goes back into that one", async () => {
  const { root, at } = await play(<Million million={nth(millions, 7)} />);
  await at(5.1);
  expect(shownWith(root, solid("blue"))).toHaveLength(1);
  await at(5.45);
  expect(shownWith(root, solid("amber"))).toHaveLength(1);
  await at(5.9);
  expect(shownIn(root)).toBe(0);
});

it("is green when it arrives later", async () => {
  const { root, at } = await play(<Million million={nth(millions, 12)} />);
  await at(5.9);
  expect(shownIn(root)).toBe(0);
  await at(6.5);
  expect(shownWith(root, solid("green"))).toHaveLength(1);
});
