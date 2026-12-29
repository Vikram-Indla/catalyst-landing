import { useThree } from "@react-three/fiber";
import { vi } from "vitest";

import { story } from "@/features/story/logic/state";
import { restOf, steps } from "@/features/story/logic/steps";
import { World } from "@/features/story/scene/world";

import { meshesOf, play, shownIn } from "./play";

const held: { canvas?: HTMLCanvasElement } = {};

function Canvas() {
  held.canvas = useThree((state) => state.gl.domElement);
  return null;
}

it("has something to show at every step, in light that it takes", async () => {
  const { root, at } = await play(<World hasShadows onReady={vi.fn()} />);
  for (const step of steps.keys()) {
    await at(restOf(step), 1);
    expect(shownIn(root)).toBeGreaterThan(8);
  }
  expect(meshesOf(root).filter((mesh) => mesh.castShadow).length).toBeGreaterThan(100);
});

it("says when it can be seen, when the graphics card drops it, and when it is back", async () => {
  const onReady = vi.fn();
  const { leave } = await play(
    <>
      <Canvas />
      <World hasShadows={false} onReady={onReady} />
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
