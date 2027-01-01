import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { PerspectiveCamera } from "three";

import { springTo } from "../logic/spring";
import { story } from "../logic/state";
import { useSetting } from "./kit/setting";

const distance = 16.5;
const across = 6.9;
const aside = 0.22;
const bar = 64;
const words = 336;
const foot = 56;
const tallness = 0.83;

interface View {
  readonly width: number;
  readonly height: number;
}

function roomBelow({ width, height }: View): number {
  const longer = Math.max(0, 360 - width) * 0.75;
  return Math.max(height * 0.25, height - words - longer - foot);
}

interface Lens {
  readonly isNarrow: boolean;
  readonly fov: number;
  readonly closest: number;
}

function reachFor(view: View, { isNarrow, fov, closest }: Lens): number {
  const { width, height } = view;
  const tall = 2 * Math.tan((fov * Math.PI) / 360) * distance;
  const underTheBar = (0.93 * closest * height) / Math.max(bar, height - bar);
  const besideAll = (across * height) / (tall * width);
  if (isNarrow) return Math.max(1, besideAll * Math.max(1, (tallness * width) / roomBelow(view)));
  return Math.max(closest, underTheBar, besideAll / 0.52);
}

interface RigProps {
  readonly zoomAt: (t: number) => number;
  readonly closest?: number | undefined;
}

/** Follows the scroll and moves one steady camera: beside the words on a wide page, below them on a narrow one. `closest` under 1 lets it come nearer where there is room. */
export function Rig({ zoomAt, closest = 1 }: RigProps) {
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
    camera.position.set(
      0,
      0,
      (distance * reachFor(size, { isNarrow, fov: camera.fov, closest })) / zoom,
    );
    const x = isNarrow ? 0 : -width * aside * lead;
    const y = isNarrow ? (roomBelow(size) - height) / 2 + foot : -bar / 2;
    camera.setViewOffset(width, height, x, y, width, height);
  });
  return null;
}
