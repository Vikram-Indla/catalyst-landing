import { solid } from "@/features/story/scene/kit/palette";
import { Badge } from "@/features/story/scene/parts/badge";

import { meshesOf, play } from "../play";

it.each(["purple", "sky"] as const)("puts the icon on a tile of its colour (%s)", async (tone) => {
  const { root } = await play(<Badge mark={{ icon: "epic", tone }} />);
  const [tile, glyph] = meshesOf(root);
  expect(tile?.material).toBe(solid(tone));
  expect(glyph?.position.z).toBeGreaterThan(0);
});
