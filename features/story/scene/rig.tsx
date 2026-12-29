import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { PerspectiveCamera } from "three";

import { zoomAt } from "../logic/shots";
import { springTo } from "../logic/spring";
import { story } from "../logic/state";
import { useSetting } from "./kit/setting";

const distance = 16.5;
const across = 6.9;
const aside = 0.22;
const bar = 64;

interface View {
  readonly width: number;
  readonly height: number;
}

function reachFor({ width, height }: View, isNarrow: boolean, fov: number): number {
  const tall = 2 * Math.tan((fov * Math.PI) / 360) * distance;
  const room = isNarrow ? width : width * 0.52;
  const underTheBar = (0.93 * height) / Math.max(bar, height - bar);
  return Math.max(1, isNarrow ? 0 : underTheBar, (across * height) / (tall * room));
}

/** Follows the scroll and moves one steady camera: beside the words on a wide page, below them on a narrow one. */
export function Rig() {
  const { lead, isNarrow } = useSetting();
  const camera = useThree((state) => state.camera);
  const speed = useRef(0);
  const hasStarted = useRef(false);
  useFrame(({ size }, seconds) => {
    if (story.isStill || !hasStarted.current) {
      story.t = story.target;
      speed.current = 0;
      hasStarted.current = true;
    } else {
      const next = springTo(story.target, { value: story.t, speed: speed.current }, seconds);
      story.t = next.value;
      speed.current = next.speed;
    }
    if (!(camera instanceof PerspectiveCamera)) return;
    const { width, height } = size;
    const zoom = isNarrow ? Math.min(1, zoomAt(story.t)) : zoomAt(story.t);
    camera.position.set(0, 0, (distance * reachFor(size, isNarrow, camera.fov)) / zoom);
    const x = isNarrow ? 0 : -width * aside * lead;
    const y = isNarrow ? -height * 0.15 : -bar / 2;
    camera.setViewOffset(width, height, x, y, width, height);
  });
  return null;
}
