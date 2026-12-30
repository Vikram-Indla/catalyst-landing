import { Glyph } from "@/features/story/scene/parts/glyph";

import { meshesOf, play } from "../play";

it("is as large as it is told, where it is told", async () => {
  const { root } = await play(<Glyph icon="check-mark" size={0.4} at={[1, 2, 3]} />);
  const [glyph] = meshesOf(root);
  expect(glyph?.scale.toArray()).toEqual([0.4, 0.4, 1]);
  expect(glyph?.position.toArray()).toEqual([1, 2, 3]);
});
