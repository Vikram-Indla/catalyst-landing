import { Trend } from "@/features/story/scene/parts/trend";

import { meshesOf, play, shownIn } from "../play";

it("draws its line with a point at the end", async () => {
  const { root, at } = await play(
    <Trend heights={[1, 2, 0]} wide={4} drawn={(t) => t} tone={() => "green"} />,
  );
  await at(0);
  expect(shownIn(root)).toBe(0);
  await at(1);
  expect(shownIn(root)).toBe(2);
  expect(meshesOf(root)[1]?.parent?.position.x).toBeCloseTo(2);
});
