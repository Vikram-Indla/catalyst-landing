import { restOf } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Score } from "@/features/story/scene/work/score";

import { play, shownIn, shownWith } from "../play";

it("grows a blue bar to the idea's score", async () => {
  const { root, at, written } = await play(<Score n={0} waiting={undefined} />);
  await at(2);
  expect(shownIn(root)).toBe(0);
  await at(restOf(3));
  expect(shownWith(root, solid("blue"))).toHaveLength(1);
  expect(written()).toContain("92");
});

it.each([true, false])(
  "gives an idea that waits its own grey card (narrow: %s)",
  async (isNarrow) => {
    const { root, at, written } = await play(<Score n={6} waiting="Mobile app" />, { isNarrow });
    await at(restOf(3));
    expect(shownWith(root, solid("dim"))).toHaveLength(2);
    expect(written()).toEqual(expect.arrayContaining(["Mobile app", "31"]));
    await at(3.2);
    expect(shownIn(root)).toBe(0);
  },
);
