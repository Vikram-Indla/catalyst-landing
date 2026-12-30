import { Wire } from "@/features/story/scene/parts/wire";

import { seenAt } from "../play";

it.each([
  [
    [0, 0],
    [2, 1],
  ],
  [
    [0, 0],
    [1, 2],
  ],
] as const)("draws itself from one thing to the other", async (from, to) => {
  expect(await seenAt(<Wire from={from} to={to} drawn={(t) => t} />, [0, 1])).toEqual([0, 1]);
});
