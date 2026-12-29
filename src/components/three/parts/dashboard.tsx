import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { ArcCurve, type Group, type Mesh, Vector3 } from "three";

import { clamp01, lerp, smooth, STATION, story } from "@/story/story";

import { ball, bar, mat, rbox, reveal, tubeThrough } from "../kit";
import { Sheet } from "./sheet";

const FROM = [0.5, 0.78, 0.62, 1.02, 0.9, 1.26, 1.12, 1.46];
const TO = [0.86, 0.7, 1.18, 1.0, 1.5, 1.34, 1.78, 1.96];
const BAR_X = -2.78;
const BAR_STEP = 0.42;
const BASE_Y = -1.52;
const KPI = [0.62, 0.48, 0.8];
const KPI_TO = [0.84, 0.71, 0.93];
const TRACK = 1.42;

const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

/**
 * Beat 0, the command view: a dashboard whose bars, trend line, gauge and KPI tiles are set by the scroll.
 * Behind it, a few sheets and a small board hint at what follows.
 */
export function Dashboard() {
  const root = useRef<Group>(null);
  const bars = useRef<(Mesh | null)[]>([]);
  const fills = useRef<(Mesh | null)[]>([]);
  const dot = useRef<Mesh>(null);

  const line = useMemo(() => {
    const points = TO.map((v, i) => new Vector3(BAR_X + i * BAR_STEP, BASE_Y + v + 0.34 + (i % 2) * 0.1, 0.36));
    return tubeThrough(points, 0.024, 72);
  }, []);
  const end = useMemo(() => new Vector3(BAR_X + 7 * BAR_STEP, BASE_Y + TO[7]! + 0.34 + 0.1, 0.36), []);
  const arc = useMemo(() => {
    const curve = new ArcCurve(0, 0, 0.82, Math.PI * 1.25, -Math.PI * 0.25, true);
    const lift = (p: { x: number; y: number }) => new Vector3(p.x, p.y, 0);
    const path = tubeThrough(curve.getPoints(40).map(lift), 0.085, 80);
    const track = tubeThrough(curve.getPoints(40).map(lift), 0.07, 80);
    return { path, track };
  }, []);

  useEffect(
    () => () => {
      line.dispose();
      arc.path.dispose();
      arc.track.dispose();
    },
    [line, arc],
  );

  useFrame((state) => {
    const intro = ease(story.intro);
    const s = smooth(clamp01(story.t / 0.42));
    bars.current.forEach((mesh, i) => {
      if (!mesh) return;
      const grown = ease(story.intro * 1.6 - i * 0.07);
      mesh.scale.y = Math.max(0.001, lerp(FROM[i]!, TO[i]!, s) * grown);
    });
    fills.current.forEach((mesh, i) => {
      if (!mesh) return;
      const v = lerp(KPI[i]!, KPI_TO[i]!, s) * intro;
      mesh.scale.x = Math.max(0.001, v);
      mesh.position.x = -TRACK / 2 + (TRACK * v) / 2;
    });
    reveal(line, ease(story.intro * 1.3 - 0.2) * lerp(0.74, 1, s));
    reveal(arc.path, lerp(0.42, 0.86, s) * intro);
    if (dot.current) dot.current.scale.setScalar(s > 0.92 && intro > 0.9 ? 1 : 0.001);
    const group = root.current;
    if (!group) return;
    const drift = story.reduced ? 0 : 1;
    const e = state.clock.elapsedTime;
    group.rotation.y = -0.3 + story.px * 0.05 * drift + Math.sin(e * 0.3) * 0.012 * drift;
    group.rotation.x = -0.05 - story.py * 0.03 * drift;
    group.position.y = STATION[0]![1] + Math.sin(e * 0.5) * 0.05 * drift + (1 - intro) * -0.5;
  });

  return (
    <group position={[STATION[0]![0], STATION[0]![1], STATION[0]![2]]}>
      <group ref={root}>
        <mesh geometry={rbox(6.5, 4.12, 0.12, 0.14)} material={mat.frame} position={[0, 0, -0.03]} />
        <mesh geometry={rbox(6.4, 4.02, 0.16, 0.12)} material={mat.glass} />

        {KPI.map((_, i) => (
          <group key={i} position={[-2.1 + i * 2.1, 1.36, 0.1]}>
            <mesh geometry={rbox(1.9, 0.86, 0.05, 0.06)} material={mat.tile} />
            <mesh geometry={rbox(0.6, 0.06, 0.02, 0.01)} material={mat.dim} position={[-0.41, 0.24, 0.035]} />
            <mesh geometry={rbox(0.86, 0.15, 0.02, 0.02)} material={mat.paper} position={[-0.28, 0.02, 0.035]} />
            <mesh geometry={rbox(TRACK, 0.05, 0.015, 0.01)} material={mat.dim} position={[0, -0.26, 0.035]} />
            <mesh
              ref={(m) => void (fills.current[i] = m)}
              geometry={rbox(TRACK, 0.05, 0.02, 0.01)}
              material={i === 2 ? mat.green : mat.blue}
              position={[0, -0.26, 0.04]}
            />
          </group>
        ))}

        <mesh geometry={rbox(3.7, 2.62, 0.05, 0.06)} material={mat.tile} position={[-1.3, -0.5, 0.1]} />
        {[0, 1, 2, 3].map((i) => (
          <mesh
            key={i}
            geometry={rbox(3.34, 0.008, 0.006, 0.002)}
            material={mat.dim}
            position={[-1.3, BASE_Y + 0.5 * i, 0.13]}
          />
        ))}
        {FROM.map((_, i) => (
          <mesh
            key={i}
            ref={(m) => void (bars.current[i] = m)}
            geometry={bar(0.24, 0.16)}
            material={i === 7 ? mat.sky : mat.blue}
            position={[BAR_X + i * BAR_STEP, BASE_Y, 0.2]}
          />
        ))}
        <mesh geometry={line} material={mat.paper} />
        <mesh ref={dot} geometry={ball(0.07)} material={mat.sky} position={end} />

        <group position={[2.1, -0.5, 0.1]}>
          <mesh geometry={rbox(1.9, 2.62, 0.05, 0.06)} material={mat.tile} />
          <group position={[0, 0.2, 0.1]}>
            <mesh geometry={arc.track} material={mat.dim} />
            <mesh geometry={arc.path} material={mat.blue} position={[0, 0, 0.02]} />
            <mesh geometry={rbox(0.52, 0.16, 0.02, 0.02)} material={mat.paper} position={[0, 0.02, 0]} />
            <mesh geometry={rbox(0.34, 0.05, 0.02, 0.01)} material={mat.dim} position={[0, -0.2, 0]} />
          </group>
          {[0, 1].map((i) => (
            <group key={i} position={[-0.55, -0.86 - i * 0.2, 0.035]}>
              <mesh geometry={rbox(0.09, 0.09, 0.02, 0.02)} material={i ? mat.dim : mat.blue} />
              <mesh geometry={rbox(0.8, 0.05, 0.02, 0.01)} material={mat.dim} position={[0.56, 0, 0]} />
            </group>
          ))}
        </group>
      </group>

      <group position={[-4.3, 2.2, -4.6]} rotation={[-0.1, 0.5, 0.06]}>
        <Sheet position={[0.1, 0.06, -0.12]} rotation={[0, 0, -0.07]} />
        <Sheet position={[0.04, 0.02, -0.06]} rotation={[0, 0, 0.04]} />
        <Sheet />
      </group>
      <group position={[4.7, 2.3, -4.2]} rotation={[0.05, -0.55, 0]}>
        <mesh geometry={rbox(2.3, 1.5, 0.08, 0.08)} material={mat.glass} />
        {[0, 1, 2].map((c) =>
          [0, 1, 2].slice(0, 3 - c).map((r) => (
            <mesh
              key={`${c}${r}`}
              geometry={rbox(0.6, 0.26, 0.04, 0.03)}
              material={c === 2 ? mat.green : mat.tile}
              position={[-0.72 + c * 0.72, 0.44 - r * 0.34, 0.06]}
            />
          )),
        )}
      </group>
    </group>
  );
}
