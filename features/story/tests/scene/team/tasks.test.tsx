import { restOf } from "@/features/story/logic/steps";
import { Tasks } from "@/features/story/scene/team/tasks";

import { play } from "../play";

it("counts nine jobs on one person, then five on each", async () => {
  const { at, written } = await play(<Tasks />);
  await at(restOf(12));
  expect(written()).toEqual(expect.arrayContaining(["Sara", "Omar", "Lina", "Fahad", "9"]));
  const before = written().length;
  await at(restOf(13));
  expect(written().slice(before)).toEqual(["5", "5", "5", "5", "0"]);
});
