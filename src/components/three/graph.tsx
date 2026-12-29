import { useFrame } from "@react-three/fiber";
import { type ReactNode, useEffect, useMemo, useRef } from "react";
import { type BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, type Group, type Material, type Mesh, PlaneGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

import { anim, lerp, part, smooth, story } from "@/story/story";

import { Count } from "./count";
import { ball, column, mat, rbox, reveal, stretch, tubeAlong } from "./kit";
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

/** The share of its slot a column takes, as in the dashboards. */
const COLUMN_SHARE = 0.6;

const columns = (count: number, w: number, d: number) => Array.from({ length: count }, () => column(w, d));

function useOwned(list: readonly BufferGeometry[]) {
  useEffect(() => () => list.forEach((geometry) => geometry.dispose()), [list]);
}

/**
 * The dashboards' column chart as solids: columns that move from one set of values to another as the story plays, each
 * figure above its column, the categories along the base. A target is a line across; a figure never sits on it.
 */
export function Bars({ beat, window, now: given, from, to, max, w, h, labels, suffix, shade, size = 0.1, target }: {
  readonly beat?: number;
  readonly window?: readonly [number, number];
  /** Sets the values directly, for a scene that keeps its own time. */
  readonly now?: (index: number) => number;
  readonly from?: readonly number[];
  readonly to: readonly number[];
  readonly max: number;
  readonly w: number;
  readonly h: number;
  readonly labels?: readonly string[];
  readonly suffix?: string;
  /** The material for a value: this is how a column shows its state. */
  readonly shade: (value: number, index: number) => Material;
  readonly size?: number;
  /** One target for every column, or a planned value for each. */
  readonly target?: number | readonly number[];
}) {
  const meshes = useRef<(Mesh | null)[]>([]);
  const tops = useRef<(Group | null)[]>([]);
  const slot = w / to.length;
  const solids = useMemo(() => columns(to.length, slot * COLUMN_SHARE, 0.2), [to.length, slot]);
  useOwned(solids);
  const now = (i: number) =>
    given
      ? given(i)
      : lerp(from?.[i] ?? 0, to[i]!, smooth(part(anim(beat ?? 0), (window?.[0] ?? 0) + i * 0.015, window?.[1] ?? 1)));
  const lineAt = (i: number) => {
    const goal = typeof target === "object" ? target[i] : target;
    return goal === undefined ? null : (goal / max) * h;
  };
  const line = typeof target === "number" ? lineAt(0) : null;
  useFrame(() => {
    to.forEach((_, i) => {
      const value = now(i);
      const top = Math.max(0.004, (value / max) * h);
      stretch(solids[i]!, top);
      const mesh = meshes.current[i];
      if (mesh) mesh.material = value < 1 ? mat.dim : shade(value, i);
      const figure = tops.current[i];
      if (!figure) return;
      const goal = lineAt(i);
      const clear = goal !== null && top + size * 2 > goal ? Math.max(top, goal) : top;
      figure.position.y = clear + size * 1.2;
    });
  });
  return (
    <group>
      <mesh geometry={rbox(w, 0.012, 0.01, 0.002)} material={mat.dim} />
      {line === null ? null : <mesh geometry={rbox(w, 0.014, 0.012, 0.003)} material={mat.paper} position={[0, line, 0]} />}
      {to.map((_, i) => (
        <group key={i} position={[lead(xOf(i, to.length, w)), 0, 0]}>
          <mesh ref={(m) => void (meshes.current[i] = m)} geometry={solids[i]} material={mat.dim} position={[0, 0, 0.11]} />
          {typeof target === "object" ? (
            <mesh geometry={rbox(slot * 0.8, 0.02, 0.03, 0.008)} material={mat.paper} position={[0, lineAt(i) ?? 0, 0.215]} />
          ) : null}
          <group ref={(g) => void (tops.current[i] = g)} position={[0, 0, 0.23]}>
            <Count value={() => now(i)} suffix={suffix} size={size} align="center" />
          </group>
          {labels ? <Label text={labels[i]!} size={0.082} color="#a9abaf" align="center" at={[0, -0.14, 0.02]} /> : null}
        </group>
      ))}
    </group>
  );
}

/** The dashboards' ranked bar chart as solids: a name, its bar, and the figure at the end of the row. */
export function Rows({ beat, window, from, to, max, w, h, names, shade }: {
  readonly beat: number;
  readonly window: readonly [number, number];
  readonly from: readonly number[];
  readonly to: readonly number[];
  readonly max: number;
  readonly w: number;
  readonly h: number;
  readonly names: readonly string[];
  readonly shade: (value: number) => Material;
}) {
  const meshes = useRef<(Mesh | null)[]>([]);
  const step = h / to.length;
  const track = w - 1.15;
  const start = -w / 2 + 0.75;
  const solids = useMemo(() => columns(to.length, step * 0.62, 0.12), [to.length, step]);
  useOwned(solids);
  const now = (i: number) => lerp(from[i]!, to[i]!, smooth(part(anim(beat), window[0] + i * 0.02, window[1])));
  useFrame(() => {
    to.forEach((_, i) => {
      const value = now(i);
      stretch(solids[i]!, Math.max(0.004, (value / max) * track));
      const mesh = meshes.current[i];
      if (mesh) mesh.material = shade(value);
    });
  });
  return (
    <group>
      {to.map((_, i) => (
        <group key={i} position={[0, h / 2 - step * (i + 0.5), 0]}>
          <Label text={names[i]!} size={0.085} color="#cecfd2" align={story.rtl ? "end" : "start"} at={[lead(-w / 2), 0, 0.03]} />
          <mesh geometry={rbox(track, step * 0.62, 0.012, 0.005)} material={mat.tile} position={[lead(start + track / 2), 0, 0.005]} />
          <mesh
            ref={(m) => void (meshes.current[i] = m)}
            geometry={solids[i]}
            material={mat.dim}
            position={[lead(start), 0, 0.07]}
            rotation={[0, 0, story.rtl ? Math.PI / 2 : -Math.PI / 2]}
          />
          <Count value={() => now(i)} size={0.1} align={story.rtl ? "start" : "end"} at={[lead(w / 2), 0, 0.04]} />
        </group>
      ))}
    </group>
  );
}

const STEPS = 120;

/** The dashed line a plan is drawn with. */
const dashes = (curve: CatmullRomCurve3, count: number): BufferGeometry =>
  mergeGeometries(
    Array.from({ length: count }, (_, i) =>
      tubeAlong(new CatmullRomCurve3([curve.getPointAt(i / count), curve.getPointAt((i + 0.55) / count)]), 0.011, 1),
    ),
  );

/** The soft fill between a line and the base, in the same steps as the line, so both are drawn together. */
const fillUnder = (curve: CatmullRomCurve3): BufferGeometry => {
  const plane = new PlaneGeometry(1, 1, STEPS, 1);
  const flat: number[] = [];
  const top = Array.from({ length: STEPS + 1 }, (_, i) => curve.getPointAt(i / STEPS));
  top.forEach((p) => flat.push(p.x, p.y, 0.012));
  top.forEach((p) => flat.push(p.x, 0, 0.012));
  plane.setAttribute("position", new Float32BufferAttribute(flat, 3));
  return plane;
};

/**
 * The dashboards' line chart as solids: the line draws itself across time over a soft fill, leaving a dot and a figure at
 * each point it passes; the plan it is compared with is dashed.
 */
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
  const marks = useRef<(Group | null)[]>([]);
  const figures = useRef<(Group | null)[]>([]);
  const made = useMemo(() => {
    const curveOf = (list: readonly number[], z: number) => {
      const curve = new CatmullRomCurve3(
        list.map((v, i) => new Vector3(lead(xOf(i, list.length, w)), ((v - min) / (max - min)) * h, z)),
        false,
        "catmullrom",
        0,
      );
      curve.arcLengthDivisions = 400;
      return curve;
    };
    const curve = curveOf(values, 0.05);
    return {
      curve,
      line: tubeAlong(curve, 0.018, STEPS),
      fill: fillUnder(curve),
      plan: compare ? dashes(curveOf(compare, 0.03), 34) : null,
    };
  }, [values, compare, w, h, min, max]);
  useEffect(
    () => () => {
      made.line.dispose();
      made.fill.dispose();
      made.plan?.dispose();
    },
    [made],
  );
  const spot = useMemo(() => new Vector3(), []);
  const run = () => smooth(part(anim(beat), window[0], window[1]));
  const reached = () => min + (made.curve.getPointAt(run(), spot).y / h) * (max - min);
  const slot = w / values.length;
  useFrame(() => {
    const k = run();
    reveal(made.line, k);
    made.fill.setDrawRange(0, Math.round(k * STEPS) * 6);
    made.curve.getPointAt(k, spot);
    if (head.current) {
      head.current.position.copy(spot);
      head.current.visible = k > 0.01;
    }
    const passed = lead(spot.x);
    values.forEach((_, i) => {
      const x = xOf(i, values.length, w);
      const mark = marks.current[i];
      const figure = figures.current[i];
      if (mark) mark.visible = k > 0.01 && x <= passed + 0.01;
      if (figure) figure.visible = passed - x > slot * 0.75;
    });
  });
  return (
    <group>
      {[0, 0.5, 1].map((y) => (
        <mesh key={y} geometry={rbox(w, 0.008, 0.006, 0.002)} material={mat.dim} position={[0, h * y, 0]} />
      ))}
      <mesh geometry={made.fill} material={colour === "green" ? mat.washGreen : mat.wash} />
      {made.plan ? <mesh geometry={made.plan} material={mat.mute} /> : null}
      <mesh geometry={made.line} material={mat[colour]} />
      {values.map((v, i) => (
        <group key={i} ref={(g) => void (marks.current[i] = g)} position={[lead(xOf(i, values.length, w)), ((v - min) / (max - min)) * h, 0.05]}>
          <mesh geometry={ball(0.036)} material={mat[colour]} />
          <group ref={(g) => void (figures.current[i] = g)}>
            <Label text={`${tenths ? (v / 10).toFixed(1) : v}${suffix ?? ""}`} size={size * 0.72} weight={653} color="#cecfd2" align="center" at={[0, size * 1.15, 0.05]} />
          </group>
        </group>
      ))}
      <group ref={head}>
        <mesh geometry={ball(0.052)} material={mat[colour]} />
        <Count value={reached} suffix={suffix} tenths={tenths} size={size} align="center" at={[0, size * 1.45, 0.07]} />
      </group>
      {labels.map((label, i) => (
        <Label key={i} text={label} size={0.08} color="#a9abaf" align="center" at={[lead(xOf(i, labels.length, w)), -0.14, 0.01]} />
      ))}
    </group>
  );
}
