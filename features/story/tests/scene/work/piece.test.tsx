import { restOf } from "@/features/story/logic/steps";
import { Piece } from "@/features/story/scene/work/piece";

import { play, shownIn } from "../play";

it("is the same card from the idea to the test, and goes back into the goal", async () => {
  const { root, at, written } = await play(<Piece n={0} />);
  const seen: boolean[] = [];
  for (const t of [1, restOf(3), restOf(5), restOf(7), 8.2]) {
    await at(t, 2);
    seen.push(shownIn(root) > 0);
  }
  expect(seen).toEqual([false, true, true, true, false]);
  expect(written()).toEqual(expect.arrayContaining(["Application form", "PRM-1", "SA"]));
});

it("fails the test and comes back in production when it is the weak one", async () => {
  const { root, at } = await play(<Piece n={2} />, { isRtl: true, isNarrow: true });
  for (const t of [5.5, 7.4, 7.8]) {
    await at(t);
    expect(shownIn(root)).toBeGreaterThan(3);
  }
});
