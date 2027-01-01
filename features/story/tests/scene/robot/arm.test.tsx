import { Arm } from "@/features/story/scene/robot/arm";

import { play } from "../play";

it("lifts to its own side, the other way round where the page reads to the left", async () => {
  const arm = <Arm side={1} raised={() => 0.5} />;
  const [left, right] = [await play(arm), await play(arm, { isRtl: true })];
  await left.at(0);
  await right.at(0);
  expect(left.root.children[0]?.rotation.z).toBeGreaterThan(1);
  expect(right.root.children[0]?.rotation.z).toBeLessThan(-1);
});
