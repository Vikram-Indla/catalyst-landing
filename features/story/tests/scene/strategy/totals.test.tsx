import { strataTime } from "@/features/story/logic/steps";
import { Totals } from "@/features/story/scene/strategy/totals";

import { play, shownIn } from "../play";

it("counts up to two, three and three", async () => {
  const { root, at, written } = await play(<Totals />, { isNarrow: true });
  await at(strataTime.restOf(0));
  expect(shownIn(root)).toBe(0);
  await at(1.6);
  expect(shownIn(root)).toBeGreaterThan(0);
  expect(written().filter((text) => text === "2")).toHaveLength(1);
  expect(written().filter((text) => text === "3")).toHaveLength(2);
});
