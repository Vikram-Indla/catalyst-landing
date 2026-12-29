import { useEffect, useMemo } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  GridHelper,
  type LineBasicMaterial,
  PointsMaterial,
} from "three";

import { tone } from "../kit";

const FLOOR_Y = -2.7;

/** The ground the stations stand over: a dark plane with a faint grid, so the camera's travel reads as distance. */
export function Floor() {
  const grid = useMemo(() => {
    const helper = new GridHelper(320, 160, tone.frame, tone.tile);
    const material = helper.material as LineBasicMaterial;
    material.transparent = true;
    material.opacity = 0.3;
    return helper;
  }, []);
  useEffect(
    () => () => {
      grid.geometry.dispose();
      (grid.material as LineBasicMaterial).dispose();
    },
    [grid],
  );
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[72, FLOOR_Y, 0]}>
        <planeGeometry args={[400, 240]} />
        <meshStandardMaterial color={0x121314} roughness={1} metalness={0} envMapIntensity={0} />
      </mesh>
      <primitive object={grid} position={[72, FLOOR_Y + 0.01, 0]} />
    </>
  );
}

/** A little still dust in the air, for depth. */
export function Dust() {
  const { geometry, material } = useMemo(() => {
    const count = 380;
    const positions = new Float32Array(count * 3);
    let seed = 7;
    const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      positions[i * 3] = -12 + random() * 172;
      positions[i * 3 + 1] = -2 + random() * 9;
      positions[i * 3 + 2] = -14 + random() * 24;
    }
    const made = new BufferGeometry();
    made.setAttribute("position", new BufferAttribute(positions, 3));
    return {
      geometry: made,
      material: new PointsMaterial({ color: tone.sky, size: 0.045, transparent: true, opacity: 0.4, depthWrite: false }),
    };
  }, []);
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );
  return <points geometry={geometry} material={material} />;
}
