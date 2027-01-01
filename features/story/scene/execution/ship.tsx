import { CylinderGeometry, ExtrudeGeometry, Shape } from "three";

import { arc, during, lerp, span } from "../../logic/easing";
import { datesAt, landedAt, todayAt } from "../../logic/projects";
import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useMade } from "../kit/use-act";
import { Move } from "../parts/move";
import { Slab } from "../parts/slab";
import { acrossOf, rowOf } from "./places";

const cableWork = 4;
const small = 0.24;

function newHull() {
  const side = new Shape();
  side.moveTo(-1.5, 0.32).lineTo(1.75, 0.42).quadraticCurveTo(1.35, 0.05, 1.05, -0.3);
  side.lineTo(-1.25, -0.3).quadraticCurveTo(-1.48, -0.2, -1.5, 0.32);
  const hull = new ExtrudeGeometry(side, {
    depth: 0.5,
    bevelEnabled: true,
    bevelSize: 0.05,
    bevelThickness: 0.06,
    bevelSegments: 3,
    curveSegments: 10,
  });
  return hull.translate(0, 0, -0.25);
}

const newDrum = () => new CylinderGeometry(0.34, 0.34, 0.46, 36).rotateX(Math.PI / 2);
const newCore = () => new CylinderGeometry(0.13, 0.13, 0.54, 24).rotateX(Math.PI / 2);

function Vessel() {
  const { lead } = useSetting();
  const [hull, drum, core] = [useMade(newHull), useMade(newDrum), useMade(newCore)];
  return (
    <group scale={[lead, 1, 1]}>
      <mesh geometry={hull} material={solid("blue")} />
      <Slab size={[3, 0.07, 0.64]} tone="paper" at={[0.02, 0.36, 0]} />
      <Slab size={[0.72, 0.5, 0.46]} round={0.1} tone="paper" at={[0.72, 0.64, 0]} />
      <Slab size={[0.6, 0.13, 0.48]} tone="sky" at={[0.76, 0.72, 0.01]} />
      <Slab size={[0.44, 0.26, 0.36]} round={0.08} tone="paper" at={[0.66, 0.98, 0]} />
      <Slab size={[0.06, 0.5, 0.06]} tone="mute" at={[0.66, 1.3, 0]} />
      <mesh geometry={drum} material={solid("amber")} position={[-0.55, 0.72, 0]} />
      <mesh geometry={core} material={solid("paper")} position={[-0.55, 0.72, 0]} />
      <Slab size={[0.12, 0.46, 0.5]} tone="mute" at={[-1.3, 0.56, 0]} />
    </group>
  );
}

function sailedTo(t: number): number {
  const [start, end] = datesAt(cableWork, t);
  return acrossOf(Math.min(end, Math.max(start, todayAt(t))));
}

/** The ship with the cable on board: it waits in port under the loose projects, then sails along the row of its own work. */
export function Ship() {
  return (
    <>
      <Move pose={(t) => ({ y: -2.84, z: 0.1, size: during(t, 2.3, 3.02) })}>
        <Slab size={[6.8, 0.34, 0.9]} round={0.14} tone="sky" />
      </Move>
      <Move
        pose={(t, seconds) => {
          const landed = landedAt(cableWork, t);
          const swell = Math.sin(seconds * 1.1) * (1 - landed);
          return {
            x: lerp(0.1, sailedTo(t), landed),
            y: lerp(-2.4, rowOf(cableWork) + 0.14, landed) + swell * 0.03,
            z: 0.3 + arc(landed) * 0.5,
            tilt: swell * 0.02,
            size: lerp(0.88, small, landed) * span(t, 2.34, 2.6),
          };
        }}
      >
        <Vessel />
      </Move>
    </>
  );
}
