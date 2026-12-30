import { strataTime } from "@/features/story/logic/steps";
import { Headline } from "@/features/story/scene/value/headline";

import { play } from "../play";

it("goes from what is claimed to what is confirmed, beside the target", async () => {
  const { at, written } = await play(<Headline />);
  for (const step of [7, 9, 10]) await at(strataTime.restOf(step));
  expect(written()).toEqual(
    expect.arrayContaining(["12", "SAR million claimed", "9", "SAR million confirmed", "11"]),
  );
  expect(written()).toContain("Target 12");
});
