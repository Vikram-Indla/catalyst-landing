import { solid } from "@/features/story/scene/kit/palette";
import { Duty } from "@/features/story/scene/sectors/banking/duty";

import { play, shownIn, shownWith } from "../../play";

it("is with its department first, and done in the end", async () => {
  const { root, at } = await play(<Duty n={3} />);
  await at(1.6);
  expect(shownIn(root)).toBeGreaterThan(0);
  expect(shownWith(root, solid("green"))).toHaveLength(0);
  await at(5.9);
  expect(shownWith(root, solid("green"))).toHaveLength(1);
});
