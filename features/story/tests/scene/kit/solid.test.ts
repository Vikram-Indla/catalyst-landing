import { Box3, Mesh, Vector3 } from "three";
import { afterEach, vi } from "vitest";

import { disposeSolids, type Size, solidOf } from "@/features/story/scene/kit/solid";

afterEach(disposeSolids);

function sizeOf(size: Size): readonly number[] {
  const mesh = new Mesh(solidOf(size));
  return new Box3().setFromObject(mesh).getSize(new Vector3()).toArray();
}

it.each<Size>([
  [5, 1.5, 0.16],
  [5.6, 0.14, 0.06],
  [1.46, 0.08, 0.6],
  [5.6, 0.012, 0.01],
])("keeps the size it is asked for: %s by %s by %s", (...size) => {
  sizeOf(size).forEach((length, axis) => {
    expect(length).toBeCloseTo(size[axis] ?? 0, 1);
  });
});

it("makes one solid for each size and frees them all", () => {
  const solid = solidOf([1, 1, 0.1]);
  expect(solidOf([1, 1, 0.1])).toBe(solid);
  const onDispose = vi.fn();
  solid.addEventListener("dispose", onDispose);
  disposeSolids();
  expect(onDispose).toHaveBeenCalledOnce();
  expect(solidOf([1, 1, 0.1])).not.toBe(solid);
});
