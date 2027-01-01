import { Body } from "@/features/story/scene/robot/body";

import { seenAt } from "../play";

it("has a belly and a ring of light", async () => {
  expect(await seenAt(<Body />, [0])).toEqual([2]);
});
