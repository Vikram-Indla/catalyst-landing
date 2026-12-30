import { solid } from "@/features/story/scene/kit/palette";
import { Person } from "@/features/story/scene/parts/person";

import { play, shownWith } from "../play";

it("is a figure with a name, and a line about them where there is one", async () => {
  const { root, written } = await play(
    <>
      <Person name="Lina" note="Owner" tone="blue" />
      <Person name="Omar" />
    </>,
  );
  expect(written()).toEqual(expect.arrayContaining(["Lina", "Owner", "Omar"]));
  expect(shownWith(root, solid("blue"))).toHaveLength(2);
});
