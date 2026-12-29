import { Standing } from "@/features/story/scene/parts/standing";

import { play, shownIn } from "../play";

it("shows how something stands, or nothing while that is not known", async () => {
  const { root, at, written } = await play(
    <Standing now={(t) => (t < 1 ? undefined : "risk")} at={[0, 0, 0]} />,
  );
  await at(0);
  expect(shownIn(root)).toBe(0);
  await at(2);
  expect(shownIn(root)).toBe(2);
  expect(written()).toContain("At risk");
});
