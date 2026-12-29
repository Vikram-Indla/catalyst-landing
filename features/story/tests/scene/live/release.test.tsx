import { restOf } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Release } from "@/features/story/scene/live/release";

import { play, shownWith } from "../play";

it("holds the release at three barriers and lifts them all before it is live", async () => {
  const { root, at, written } = await play(<Release />);
  await at(restOf(8));
  expect(shownWith(root, solid("mute"))).toHaveLength(3);
  expect(shownWith(root, solid("green"))).toHaveLength(0);
  await at(restOf(9));
  expect(shownWith(root, solid("mute"))).toHaveLength(0);
  expect(shownWith(root, solid("green"))).toHaveLength(1);
  expect(written()).toEqual(
    expect.arrayContaining(["Quality", "Security", "Business", "Approved", "Live"]),
  );
});
