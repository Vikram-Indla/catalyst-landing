import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { ArcCurve, type Group, type Mesh, Vector3 } from "three";

import { clamp01, lerp, smooth, STATION, story } from "@/story/story";

import { Count } from "../count";
import { Bars, lead } from "../graph";
import { mat, rbox, reveal, tubeThrough } from "../kit";
import { Label } from "../label";
import { Sheet } from "./sheet";

const KPI_NAME = ["onTrack", "milestones", "kpisReporting"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

/** Work delivered each month, before and after the visitor starts to scroll, against what was planned. */
const FROM = [22, 19, 26, 24, 30, 21, 18, 14];
const TO = [22, 19, 26, 24, 30, 33, 36, 39];
const PLAN = [20, 22, 24, 26, 28, 30, 32, 34];
const UNIT = 0.043;
const BAR_X = -2.78;
const BAR_STEP = 0.42;
const BASE_Y = -1.52;
const KPI = [0.44, 0.48, 0.72];
const KPI_TO = [0.68, 0.71, 0.93];
const HEALTH = [0.48, 0.82] as const;
const LAST_CYCLE = 0.61;
const TRACK = 1.42;

const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

/**
 * Beat 0, the command view: a dashboard whose bars, trend line, gauge and KPI tiles are set by the scroll.
 * Behind it, a few sheets and a small board hint at what follows.
 */
export function Dashboard() {
  const root = useRef<Group>(null);
  const fills = useRef<(Mesh | null)[]>([]);
  const dial = useRef<Mesh>(null);
  const dialKey = useRef<Mesh>(null);

  const arc = useMemo(() => {
    const curve = new ArcCurve(0, 0, 0.8, Math.PI * 1.25, -Math.PI * 0.25, true);
    const lift = (p: { x: number; y: number }) => new Vector3(p.x, p.y, 0);
    const path = tubeThrough(curve.getPoints(40).map(lift), 0.09, 80);
    const track = tubeThrough(curve.getPoints(40).map(lift), 0.082, 80);
    return { path, track };
  }, []);

  useEffect(
    () => () => {
      arc.path.dispose();
      arc.track.dispose();
    },
    [arc],
  );

  const scrolled = () => smooth(clamp01(story.t / 0.42));
  const barNow = (i: number) => lerp(FROM[i]!, TO[i]!, scrolled()) * ease(story.intro * 1.6 - i * 0.07);
  const kpiNow = (i: number) => lerp(KPI[i]!, KPI_TO[i]!, scrolled()) * ease(story.intro);
  const healthNow = () => lerp(HEALTH[0], HEALTH[1], scrolled()) * ease(story.intro);

  useFrame((state) => {
    const intro = ease(story.intro);
    fills.current.forEach((mesh, i) => {
      if (!mesh) return;
      const v = kpiNow(i);
      mesh.scale.x = Math.max(0.001, v);
      mesh.position.x = lead(-TRACK / 2 + (TRACK * v) / 2);
    });
    reveal(arc.path, healthNow());
    const reached = healthNow() >= LAST_CYCLE ? mat.green : mat.blue;
    if (dial.current) dial.current.material = reached;
    if (dialKey.current) dialKey.current.material = reached;
    const group = root.current;
    if (!group) return;
    const drift = story.reduced ? 0 : 1;
    const e = state.clock.elapsedTime;
    group.rotation.y = -0.2 + story.px * 0.05 * drift + Math.sin(e * 0.3) * 0.012 * drift;
    group.rotation.x = -0.05 - story.py * 0.03 * drift;
    group.position.y = STATION[0]![1] + Math.sin(e * 0.5) * 0.05 * drift + (1 - intro) * -0.5;
  });

  const start = story.rtl ? "end" : "start";
  const end = story.rtl ? "start" : "end";

  return (
    <group position={[STATION[0]![0], STATION[0]![1], STATION[0]![2]]}>
      <group ref={root}>
        <mesh geometry={rbox(6.5, 4.12, 0.12, 0.14)} material={mat.frame} position={[0, 0, -0.03]} />
        <mesh geometry={rbox(6.4, 4.02, 0.16, 0.12)} material={mat.glass} />

        {KPI.map((_, i) => (
          <group key={i} position={[lead(-2.1 + i * 2.1), 1.36, 0.1]}>
            <mesh geometry={rbox(1.9, 0.86, 0.05, 0.06)} material={mat.tile} />
            <Label text={KPI_NAME[i]!} size={0.1} color="#a9abaf" align={start} at={[lead(-0.72), 0.285, 0.04]} />
            <Count value={() => kpiNow(i) * 100} suffix="%" size={0.25} align={start} at={[lead(-0.745), -0.01, 0.04]} />
            <mesh geometry={rbox(TRACK, 0.05, 0.015, 0.01)} material={mat.dim} position={[0, -0.26, 0.035]} />
            <mesh
              ref={(m) => void (fills.current[i] = m)}
              geometry={rbox(TRACK, 0.05, 0.02, 0.01)}
              material={i === 2 ? mat.green : mat.blue}
              position={[0, -0.26, 0.04]}
            />
          </group>
        ))}

        <mesh geometry={rbox(3.7, 2.62, 0.05, 0.06)} material={mat.tile} position={[lead(-1.3), -0.5, 0.1]} />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            geometry={rbox(3.34, 0.008, 0.006, 0.002)}
            material={mat.dim}
            position={[lead(-1.3), BASE_Y + 10 * UNIT * i, 0.13]}
          />
        ))}
        <Label text="deliveredTitle" size={0.1} weight={600} align={start} at={[lead(-3), 0.6, 0.14]} />
        <mesh geometry={rbox(0.09, 0.09, 0.02, 0.02)} material={mat.green} position={[lead(-2.95), 0.4, 0.14]} />
        <Label text="ahead" size={0.078} color="#a9abaf" align={start} at={[lead(-2.87), 0.4, 0.14]} />
        <mesh geometry={rbox(0.09, 0.09, 0.02, 0.02)} material={mat.amber} position={[lead(-1.83), 0.4, 0.14]} />
        <Label text="behind" size={0.078} color="#a9abaf" align={start} at={[lead(-1.75), 0.4, 0.14]} />
        <mesh geometry={rbox(0.16, 0.025, 0.02, 0.01)} material={mat.paper} position={[lead(-0.72), 0.4, 0.14]} />
        <Label text="planned" size={0.078} color="#a9abaf" align={start} at={[lead(-0.61), 0.4, 0.14]} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Label key={i} text={String(i * 10)} size={0.075} mono color="#96999e" align={end} at={[lead(-2.96), BASE_Y + 10 * UNIT * i, 0.14]} />
        ))}
        <group position={[lead(BAR_X + BAR_STEP * 3.5), BASE_Y, 0.13]}>
          <Bars
            now={barNow}
            to={TO}
            max={40}
            w={BAR_STEP * 8}
            h={40 * UNIT}
            size={0.105}
            target={PLAN}
            labels={MONTHS}
            shade={(value, i) => (value >= PLAN[i]! ? mat.green : mat.amber)}
          />
        </group>

        <group position={[lead(2.1), -0.5, 0.1]}>
          <mesh geometry={rbox(1.9, 2.62, 0.05, 0.06)} material={mat.tile} />
          <group position={[0, 0.2, 0.1]}>
            <mesh geometry={arc.track} material={mat.dim} />
            <mesh ref={dial} geometry={arc.path} material={mat.blue} position={[0, 0, 0.02]} />
            <Count value={() => healthNow() * 100} suffix="%" size={0.3} align="center" at={[0, 0.04, 0]} />
            <Label text="health" size={0.085} color="#a9abaf" align="center" at={[0, -0.26, 0]} />
          </group>
          {[0, 1].map((i) => (
            <group key={i} position={[lead(-0.55), -0.86 - i * 0.2, 0.035]}>
              <mesh ref={i ? undefined : dialKey} geometry={rbox(0.09, 0.09, 0.02, 0.02)} material={i ? mat.dim : mat.blue} />
              <Label text={i ? "lastCycle" : "thisCycle"} size={0.08} color="#a9abaf" align={start} at={[lead(0.1), 0, 0]} />
              <Count value={() => (i ? LAST_CYCLE : healthNow()) * 100} suffix="%" size={0.085} align={end} at={[lead(1.12), 0, 0]} />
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
