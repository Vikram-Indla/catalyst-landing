import { Knot } from "@/features/story/scene/strategy/knot";

import { play, shownIn } from "../play";

it("ties the files up before Catalyst and is gone after", async () => {
  const { root, at } = await play(<Knot />);
  await at(0.5);
  expect(shownIn(root)).toBe(1);
  await at(1.5);
  expect(shownIn(root)).toBe(0);
});

it("stays away on a phone, where it would cross the words", async () => {
  const { root, at } = await play(<Knot />, { isNarrow: true });
  await at(0.5);
  expect(shownIn(root)).toBe(0);
});
