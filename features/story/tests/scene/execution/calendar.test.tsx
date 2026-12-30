import { strataTime } from "@/features/story/logic/steps";
import { Calendar } from "@/features/story/scene/execution/calendar";

import { play, shownIn } from "../play";

it("opens once the projects share it", async () => {
  const { root, at, written } = await play(<Calendar />);
  await at(strataTime.restOf(3));
  expect(shownIn(root)).toBe(0);
  await at(strataTime.restOf(5));
  expect(shownIn(root)).toBeGreaterThan(16);
  expect(written()).toEqual(expect.arrayContaining(["Jan", "Aug", "Today"]));
});
