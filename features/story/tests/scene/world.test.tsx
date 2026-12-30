import { useThree } from "@react-three/fiber";
import { vi } from "vitest";

import { story } from "@/features/story/logic/state";
import { Slab } from "@/features/story/scene/parts/slab";
import { World } from "@/features/story/scene/world";

import { meshesOf, play } from "./play";

const held: { canvas?: HTMLCanvasElement } = {};

function Canvas() {
  held.canvas = useThree((state) => state.gl.domElement);
  return null;
}

it("puts its parts in light that they take", async () => {
  const { root, at } = await play(
    <World hasShadows onReady={vi.fn()}>
      <Slab size={[1, 1, 0.1]} />
    </World>,
  );
  await at(0.5, 1);
  expect(meshesOf(root).filter((mesh) => mesh.castShadow)).toHaveLength(1);
});

it("says when it can be seen, when the graphics card drops it, and when it is back", async () => {
  const onReady = vi.fn();
  const { leave } = await play(
    <>
      <Canvas />
      <World hasShadows={false} onReady={onReady}>
        {null}
      </World>
    </>,
  );
  await vi.waitFor(() => {
    expect(onReady).toHaveBeenLastCalledWith(true);
  });
  held.canvas?.dispatchEvent(new Event("webglcontextlost"));
  expect(onReady).toHaveBeenLastCalledWith(false);
  held.canvas?.dispatchEvent(new Event("webglcontextrestored"));
  expect(onReady).toHaveBeenLastCalledWith(true);
  expect(story.invalidate).toBeDefined();
  await leave();
  expect(story.invalidate).toBeUndefined();
});
