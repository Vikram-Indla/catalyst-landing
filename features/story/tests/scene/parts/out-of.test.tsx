import { OutOf } from "@/features/story/scene/parts/out-of";

import { play } from "../play";

it("writes the number and the whole", async () => {
  const { at, written } = await play(<OutOf value={(t) => t * 10} whole="/ 24 done" />);
  await at(2);
  expect(written()).toEqual(expect.arrayContaining(["20", "/ 24 done"]));
});
