import { useThree } from "@react-three/fiber";
import type { Camera } from "three";

import { zoomAt } from "@/features/story/logic/shots";
import { story } from "@/features/story/logic/state";
import { Rig } from "@/features/story/scene/rig";

import { play } from "./play";

const eye: { camera?: Camera } = {};

function Eye() {
  eye.camera = useThree((state) => state.camera);
  return null;
}

const scene = (
  <>
    <Rig zoomAt={zoomAt} />
    <Eye />
  </>
);

it("starts where the page is and then follows the scroll without a jump", async () => {
  story.target = 4;
  const { at } = await play(scene);
  await at(0);
  expect(story.t).toBe(4);
  story.target = 6;
  await at(4);
  expect(story.t).toBeGreaterThan(4);
  expect(story.t).toBeLessThan(5);
});

it("goes straight to the moment for less motion", async () => {
  const { at } = await play(scene, { isNarrow: true });
  Object.assign(story, { isStill: true, target: 7 });
  await at(1);
  expect(story.t).toBe(7);
});

it("keeps the camera straight in front, far enough to see the scene", async () => {
  const { at } = await play(scene, { isRtl: true });
  await at(0);
  expect(eye.camera?.position.x).toBe(0);
  expect(eye.camera?.position.z).toBeGreaterThan(14);
});

it("steps back on a short phone, so the scene stays below the words", async () => {
  const far: number[] = [];
  for (const height of [844, 667]) {
    const { at, leave } = await play(scene, { isNarrow: true, size: { width: 375, height } });
    await at(0);
    far.push((eye.camera?.position.z ?? 0) / height);
    await leave();
  }
  expect(far[1]).toBeGreaterThan((far[0] ?? 0) * 1.1);
});
