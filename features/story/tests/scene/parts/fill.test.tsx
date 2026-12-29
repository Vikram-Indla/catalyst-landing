import { Fill } from "@/features/story/scene/parts/fill";

import { meshesOf, play } from "../play";

const half = () => 0.5;

it.each([
  [false, -1],
  [true, 1],
])("fills from where the page starts to read (right to left: %s)", async (isRtl, side) => {
  const { root, at } = await play(<Fill size={[4, 0.2, 0.1]} tone="green" share={half} />, {
    isRtl,
  });
  await at(0);
  const [bar] = meshesOf(root);
  expect(bar?.scale.x).toBe(0.5);
  expect(bar?.position.x).toBeCloseTo(side);
});

it("follows another bar, and is gone when it is empty", async () => {
  const { root, at } = await play(
    <Fill size={[4, 0.2, 0.1]} tone="red" share={(t) => t} from={half} />,
  );
  const [bar] = meshesOf(root);
  await at(0.5);
  expect(bar?.position.x).toBeCloseTo(1);
  await at(0);
  expect(bar?.visible).toBe(false);
});
