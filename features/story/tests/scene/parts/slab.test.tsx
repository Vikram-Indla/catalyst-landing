import { MeshBasicMaterial } from "three";

import { solid } from "@/features/story/scene/kit/palette";
import { solidOf } from "@/features/story/scene/kit/solid";
import { Slab } from "@/features/story/scene/parts/slab";

import { meshesOf, play } from "../play";

it("is a shared solid in a shared colour, or in a material of its own", async () => {
  const own = new MeshBasicMaterial();
  const { root } = await play(
    <>
      <Slab size={[1, 1, 0.1]} tone="blue" at={[1, 2, 3]} />
      <Slab size={[1, 1, 0.1]} material={own} />
    </>,
  );
  const [first, second] = meshesOf(root);
  expect(first?.geometry).toBe(solidOf([1, 1, 0.1]));
  expect(first?.material).toBe(solid("blue"));
  expect(first?.position.toArray()).toEqual([1, 2, 3]);
  expect(second?.material).toBe(own);
});
