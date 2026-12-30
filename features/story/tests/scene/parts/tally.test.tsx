import { Tally } from "@/features/story/scene/parts/tally";

import { play } from "../play";

it("counts, and says what", async () => {
  const { at, written } = await play(<Tally value={(t) => t * 10} label="votes" />);
  await at(4);
  expect(written()).toEqual(expect.arrayContaining(["votes", "40"]));
});
