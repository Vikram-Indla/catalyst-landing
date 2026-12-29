import { Label } from "@/features/story/scene/parts/label";

import { play, textsIn } from "../play";

it("writes its text and starts at its point", async () => {
  const { root, written } = await play(<Label text="Off track" align="left" at={[1, 2, 0]} />);
  expect(written()).toContain("Off track");
  const [strip] = textsIn(root);
  expect(strip?.position.x).toBeCloseTo(1 + (strip?.scale.x ?? 0) / 2);
  expect(strip?.position.y).toBe(2);
});
