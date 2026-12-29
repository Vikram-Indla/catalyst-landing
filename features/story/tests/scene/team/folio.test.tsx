import { restOf } from "@/features/story/logic/steps";
import { solid } from "@/features/story/scene/kit/palette";
import { Folio } from "@/features/story/scene/team/folio";

import { play, shownWith } from "../play";

it("types the question first and then brings the answer", async () => {
  const { root, at, written } = await play(<Folio />);
  await at(9.3);
  expect(written().some((text) => text.endsWith("|"))).toBe(true);
  expect(shownWith(root, solid("sky"))).toHaveLength(0);
  await at(restOf(15));
  expect(written()).toContain("why did payments slow down");
  expect(shownWith(root, solid("sky"))).toHaveLength(1);
});
