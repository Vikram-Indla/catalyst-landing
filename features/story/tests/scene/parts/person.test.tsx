import { solid } from "@/features/story/scene/kit/palette";
import { Person } from "@/features/story/scene/parts/person";

import { play, shownWith } from "../play";

it("puts someone's initials on a disc", async () => {
  const { root, written } = await play(<Person initials="SA" size={0.2} at={[0, 0, 0]} />);
  expect(written()).toContain("SA");
  expect(shownWith(root, solid("frame"))).toHaveLength(1);
});
