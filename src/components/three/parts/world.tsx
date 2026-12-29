import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  GridHelper,
  type LineBasicMaterial,
  type Mesh,
  PointsMaterial,
  Vector3,
} from "three";

import { BEATS, clamp01, STATION, story } from "@/story/story";

import { ball, mat, reveal, tone, tubeThrough } from "../kit";

const FLOOR_Y = -2.7;

/** The thread from strategy to result: one lit line that runs under every station, drawn as far as the story has got. */
export function Thread() {
  const head = useRef<Mesh>(null);
  const { geometry, curve } = useMemo(() => {
    const points = [new Vector3(-9, FLOOR_Y + 0.08, 3)];
    STATION.forEach(([x, , z], i) => {
      if (i === 2) return;
      points.push(new Vector3(x - 4, FLOOR_Y + 0.08, z + 3.4), new Vector3(x + 4, FLOOR_Y + 0.08, z + 3.4));
    });
    points.push(new Vector3(160, FLOOR_Y + 0.08, 0));
    const tube = tubeThrough(points, 0.012, 640);
    return { geometry: tube, curve: tube.parameters.path };
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(() => {
    const drawn = clamp01(0.1 + (story.t / BEATS) * 0.86 + story.intro * 0.04);
    reveal(geometry, drawn);
    if (head.current) head.current.position.copy(curve.getPoint(drawn));
  });

  return (
    <>
      <mesh geometry={geometry} material={mat.thread} />
      <mesh ref={head} geometry={ball(0.09)} material={mat.thread} />
    </>
  );
}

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
