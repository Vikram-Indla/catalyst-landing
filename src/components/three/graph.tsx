import { useFrame } from "@react-three/fiber";
import { type ReactNode, useEffect, useMemo, useRef } from "react";
import { type Group, type Material, type Mesh, Vector3 } from "three";

import { anim, lerp, part, smooth, story } from "@/story/story";

import { Count } from "./count";
import { ball, bar, mat, rbox, reveal, tubeThrough } from "./kit";
import { Label } from "./label";

type Vec = readonly [number, number, number];

/** Mirrors a position for right-to-left text. */
export const lead = (x: number) => (story.rtl ? -x : x);

const xOf = (i: number, count: number, width: number) => -width / 2 + (width * (i + 0.5)) / count;

/** A titled panel for a graph. It rises into place at its moment in the story. */
export function Panel({ beat, from, w, h, at, tilt = 0, title, note, children }: {
  readonly beat: number;
  readonly from: number;
  readonly w: number;
  readonly h: number;
  readonly at: Vec;
  readonly tilt?: number;
  readonly title: string;
  readonly note?: string;
  readonly children: ReactNode;
}) {
  const root = useRef<Group>(null);
  useFrame(() => {
    const up = smooth(part(anim(beat), from, from + 0.16));
    if (!root.current) return;
    root.current.visible = up > 0.01;
    root.current.position.y = at[1] - (1 - up) * 0.5;
    root.current.scale.setScalar(Math.max(0.001, 0.9 + up * 0.1));
  });
  return (
    <group ref={root} position={[at[0], at[1], at[2]]} rotation={[tilt, 0, 0]}>
      <mesh geometry={rbox(w + 0.1, h + 0.1, 0.1, 0.08)} material={mat.frame} position={[0, 0, -0.04]} />
      <mesh geometry={rbox(w, h, 0.12, 0.07)} material={mat.lane} />
      <Label text={title} size={0.095} weight={600} align={story.rtl ? "end" : "start"} at={[lead(-w / 2 + 0.16), h / 2 - 0.17, 0.07]} />
      {note ? <Label text={note} size={0.08} color="#a9abaf" align={story.rtl ? "start" : "end"} at={[lead(w / 2 - 0.16), h / 2 - 0.17, 0.07]} /> : null}
      <group position={[0, 0, 0.08]}>{children}</group>
    </group>
  );
}

/**
 * Bars that move from one set of values to another as the story plays, each with its figure on top. With a target line
 * the figure sits inside the bar, clear of the line.
 */
export function Bars({ beat, window, from, to, max, w, h, thick = 0.3, labels, suffix, shade, size = 0.09, target }: {
  readonly beat: number;
  readonly window: readonly [number, number];
  readonly from?: readonly number[];
  readonly to: readonly number[];
  readonly max: number;
  readonly w: number;
  readonly h: number;
  readonly thick?: number;
  readonly labels?: readonly string[];
  readonly suffix?: string;
  /** The material for a value: this is how a bar shows its state. */
  readonly shade: (value: number, index: number) => Material;
  readonly size?: number;
  readonly target?: number;
}) {
  const bars = useRef<(Mesh | null)[]>([]);
  const tops = useRef<(Group | null)[]>([]);
  const now = (i: number) => {
    const start = window[0] + i * 0.015;
    return lerp(from?.[i] ?? 0, to[i]!, smooth(part(anim(beat), start, window[1])));
  };
  useFrame(() => {
    to.forEach((_, i) => {
      const value = now(i);
      const mesh = bars.current[i];
      const top = tops.current[i];
      if (mesh) {
        mesh.scale.y = Math.max(0.001, (value / max) * h);
        mesh.material = value < 1 ? mat.dim : shade(value, i);
      }
      if (top) top.position.y = (value / max) * h + (target === undefined ? size * 1.15 : -size * 1.5);
    });
  });
  return (
    <group>
      <mesh geometry={rbox(w, 0.012, 0.01, 0.002)} material={mat.dim} />
      {target === undefined ? null : (
        <mesh geometry={rbox(w, 0.014, 0.01, 0.003)} material={mat.paper} position={[0, (target / max) * h, -0.004]} />
      )}
      {to.map((_, i) => (
        <group key={i} position={[xOf(i, to.length, w), 0, 0]}>
          <mesh ref={(m) => void (bars.current[i] = m)} geometry={bar(thick, 0.1)} material={mat.dim} position={[0, 0, 0.05]} />
          <group ref={(g) => void (tops.current[i] = g)} position={[0, 0, 0.11]}>
            <Count value={() => now(i)} suffix={suffix} size={size} align="center" color={target === undefined ? undefined : "#18191a"} />
          </group>
          {labels ? <Label text={labels[i]!} size={0.078} color="#a9abaf" align="center" at={[0, -0.13, 0.02]} /> : null}
        </group>
      ))}
    </group>
  );
}

/** A line that draws itself across time, with its first and last figures, and a quieter line to compare it with. */
export function Trend({ beat, window, values, compare, min = 0, max, w, h, labels, suffix, tenths, tone: colour = "blue", size = 0.12 }: {
  readonly beat: number;
  readonly window: readonly [number, number];
  readonly values: readonly number[];
  readonly compare?: readonly number[];
  readonly min?: number;
  readonly max: number;
  readonly w: number;
  readonly h: number;
  readonly labels: readonly string[];
  readonly suffix?: string;
  /** The values are tenths: 13 reads 1.3. */
  readonly tenths?: boolean;
  readonly tone?: "blue" | "green";
  readonly size?: number;
}) {
  const head = useRef<Group>(null);
  const place = useMemo(
    () => (list: readonly number[], z: number) =>
      list.map((v, i) => new Vector3(xOf(i, list.length, w), ((v - min) / (max - min)) * h, z)),
    [w, h, min, max],
  );
  const points = useMemo(() => place(values, 0.04), [place, values]);
  const line = useMemo(() => tubeThrough(points, 0.022, 90), [points]);
  const other = useMemo(() => (compare ? tubeThrough(place(compare, 0.02), 0.01, 40) : null), [place, compare]);
  const drops = useRef<(Mesh | null)[]>([]);
  useEffect(
    () => () => {
      line.dispose();
      other?.dispose();
    },
    [line, other],
  );
  const run = () => smooth(part(anim(beat), window[0], window[1]));
  const valueAt = (k: number) => {
    const f = k * (values.length - 1);
    const i = Math.min(Math.floor(f), values.length - 2);
    return lerp(values[i]!, values[i + 1]!, f - i);
  };
  useFrame(() => {
    const k = run();
    reveal(line, k);
    if (other) reveal(other, Math.min(1, k * 1.6));
    const f = k * (values.length - 1);
    const i = Math.min(Math.floor(f), values.length - 2);
    head.current?.position.lerpVectors(points[i]!, points[i + 1]!, f - i);
    if (head.current) head.current.visible = k > 0.01;
    drops.current.forEach((mesh, n) => {
      if (mesh) mesh.scale.y = Math.max(0.001, points[n]!.y * smooth(part(f, n - 0.6, n)));
    });
  });
  return (
    <group>
      {[0, 0.5, 1].map((y) => (
        <mesh key={y} geometry={rbox(w, 0.008, 0.008, 0.002)} material={mat.dim} position={[0, h * y, 0]} />
      ))}
      {values.map((_, i) => (
        <mesh
          key={i}
          ref={(m) => void (drops.current[i] = m)}
          geometry={bar((w / values.length) * 0.62, 0.012)}
          material={mat.tile}
          position={[xOf(i, values.length, w), 0, 0.006]}
        />
      ))}
      {other ? <mesh geometry={other} material={mat.mute} /> : null}
      <mesh geometry={line} material={mat[colour]} />
      <group ref={head}>
        <mesh geometry={ball(0.05)} material={mat.paper} />
        <Count value={() => valueAt(run())} suffix={suffix} tenths={tenths} size={size} align="center" at={[0, size * 1.6, 0.06]} />
      </group>
      {labels.map((label, i) => (
        <Label key={i} text={label} size={0.072} color="#a9abaf" align="center" at={[xOf(i, labels.length, w), -0.13, 0.01]} />
      ))}
    </group>
  );
}
