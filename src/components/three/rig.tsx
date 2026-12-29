import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type { PerspectiveCamera } from "three";

import { story } from "@/story/story";

/** Seconds the scene takes to catch up with the scroll. */
const LAG = 0.3;
const DISTANCE = 16.5;
/** How much of the scene must fit across a narrow screen, in scene units. */
const ACROSS = 6.9;
/** Where the objects stand on a wide page: this share of its width off the middle. The first screen's line meets it. */
export const ASIDE = 0.22;

/** Smooths the scroll and keeps one steady camera on the objects, beside the words on a wide page and below them on a narrow one. */
export function Rig() {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const speed = useRef(0);
  const started = useRef(false);
  const frame = useRef("");

  useFrame((state, delta) => {
    // The spring is exact for any step, so a slow computer still arrives on time; the cap is for a tab that was away.
    const dt = Math.min(delta, 0.25);
    if (story.reduced || !started.current) {
      story.t = story.target;
      speed.current = 0;
      started.current = true;
    } else {
      // A critically damped spring: it picks up speed and slows down with the scroll, and never jerks.
      const w = 2 / LAG;
      const gap = story.t - story.target;
      const push = (speed.current + w * gap) * dt;
      const fade = Math.exp(-w * dt);
      speed.current = (speed.current - w * push) * fade;
      story.t = story.target + (gap + push) * fade;
    }
    const { width, height } = state.size;
    const key = `${width}|${height}|${story.rtl}|${story.narrow}`;
    if (key === frame.current) return;
    frame.current = key;
    const view = 2 * Math.tan((camera.fov * Math.PI) / 360) * DISTANCE;
    const room = story.narrow ? width : width * 0.52;
    const reach = Math.max(1, (ACROSS * height) / (view * room));
    camera.position.set(0, 0, DISTANCE * reach);
    camera.lookAt(0, 0, 0);
    const aside = story.narrow ? 0 : -width * ASIDE * (story.rtl ? -1 : 1);
    camera.setViewOffset(width, height, aside, story.narrow ? -height * 0.15 : -height * 0.03, width, height);
  });
  return null;
}
