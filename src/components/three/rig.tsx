import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { type PerspectiveCamera, Vector3 } from "three";

import { type Shot, shotAt, story } from "@/story/story";

const shot: Shot = { px: 0, py: 0, pz: 0, tx: 0, ty: 0, tz: 0, side: 0, phone: 1 };
const wantAt = new Vector3();
const wantLook = new Vector3();
const look = new Vector3();

/**
 * Moves the camera along the film. It smooths the scroll, eases between beats, keeps the objects on their side of the
 * page (mirrored for right-to-left) and pulls back on a narrow screen. With reduced motion it places the camera at once.
 */
export function Rig() {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const started = useRef(false);
  const shift = useRef({ x: Number.NaN, y: Number.NaN, w: 0, h: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const instant = story.reduced || !started.current;
    story.intro = story.reduced ? 1 : Math.min(1, story.intro + dt / 1.7);
    story.t = instant ? story.target : story.t + (story.target - story.t) * (1 - Math.exp(-dt * 6.5));
    if (Math.abs(story.target - story.t) < 0.0004) story.t = story.target;

    shotAt(story.t, shot);
    wantLook.set(shot.tx, shot.ty, shot.tz);
    wantAt.set(shot.px, shot.py, shot.pz);
    const { width, height } = state.size;
    const aspect = width / height;
    const reach = story.narrow ? shot.phone : aspect < 1.5 ? 1.4 : 1.12;
    wantAt.sub(wantLook).multiplyScalar(reach).add(wantLook);
    if (!story.reduced) {
      const e = state.clock.elapsedTime;
      const settle = 1 - story.intro;
      wantAt.x += Math.sin(e * 0.21) * 0.12 + story.px * 0.25;
      wantAt.y += Math.sin(e * 0.17 + 1) * 0.08 - story.py * 0.15 + settle * settle * 0.8;
      wantAt.z += settle * settle * 2.4;
    }

    if (instant) {
      camera.position.copy(wantAt);
      look.copy(wantLook);
      started.current = true;
    } else {
      const k = 1 - Math.exp(-dt * 8);
      camera.position.lerp(wantAt, k);
      look.lerp(wantLook, k);
    }
    camera.lookAt(look);

    const side = shot.side * (story.rtl ? -1 : 1);
    const x = story.narrow ? 0 : -side * width * 0.235;
    const y = 0;
    const now = shift.current;
    if (Math.abs(now.x - x) > 0.5 || now.y !== y || now.w !== width || now.h !== height) {
      shift.current = { x, y, w: width, h: height };
      camera.setViewOffset(width, height, x, y, width, height);
    }
  });
  return null;
}
