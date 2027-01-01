import { strataTime } from "@/features/story/logic/steps";
import { Ship } from "@/features/story/scene/execution/ship";
import { solid } from "@/features/story/scene/kit/palette";

import { play, shownWith } from "../play";

it("waits in port with the cable on board, and sails once the permit is there", async () => {
  const { root, at } = await play(<Ship />);
  await at(strataTime.restOf(3));
  expect(shownWith(root, solid("sky")).length).toBeGreaterThan(1);
  const [drum] = shownWith(root, solid("amber"));
  const acrossOf = () => drum?.matrixWorld.elements[12] ?? 0;
  await at(strataTime.restOf(5));
  root.updateMatrixWorld(true);
  const waiting = acrossOf();
  await at(strataTime.restOf(6));
  root.updateMatrixWorld(true);
  expect(acrossOf()).toBeGreaterThan(waiting);
});
