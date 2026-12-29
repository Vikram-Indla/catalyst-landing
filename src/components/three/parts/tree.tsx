import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CubicBezierCurve3, type Group, type Mesh, type MeshStandardMaterial, Vector3 } from "three";

import { anim, lerp, part, smooth, STATION, story } from "@/story/story";

import { Count } from "../count";
import { Bars, lead, Trend } from "../graph";
import { mat, rbox, reveal, ringPart, sweepTo, tubeAlong } from "../kit";
import { Label } from "../label";
import { Sheet } from "./sheet";

const bend = (x: number) => -x * x * 0.03;
const node = (x: number, y: number): Vector3 => new Vector3(x, y, bend(x));

const COLUMN = 1.34;
const LEAF_X = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((n) => n * COLUMN);
const ROOT = node(0, 3.02);
const THEMES = [-2, 0, 2].map((n) => node(n * COLUMN, 1.76));
const OKRS = LEAF_X.map((x) => node(x, 0.46));
const CARDS = LEAF_X.map((x) => node(x, -0.72));
const RESULTS = LEAF_X.map((x) => new Vector3(x, -1.42, 0));
const HOMES = [ROOT, ...THEMES, ...OKRS, ...CARDS];

/**
 * The figures add up, as they would in the product: a theme is the average of its two objectives, the goal is the
 * average of all six, and the projects under the objectives total 148. All of them are illustrative.
 */
const MEASURED = [91, 79, 93, 58, 88, 84];
const TARGET = 85;
const mean = (list: readonly number[]) => list.reduce((sum, v) => sum + v, 0) / list.length;
const THEME_SCORE = [0, 2, 4].map((i) => mean(MEASURED.slice(i, i + 2)));
const GOAL_SCORE = mean(MEASURED);
/** Projects under each objective: on track, at risk, critical. */
const SPLIT = [
  [22, 5, 1],
  [13, 6, 3],
  [26, 4, 1],
  [7, 6, 6],
  [20, 5, 1],
  [13, 6, 3],
] as const;
const COUNTS = SPLIT.map((row) => row[0] + row[1] + row[2]);
const TOTALS = [0, 1, 2].map((s) => SPLIT.reduce((sum, row) => sum + row[s]!, 0));
const ALL = TOTALS.reduce((sum, v) => sum + v, 0);

const STATES = ["green", "amber", "red"] as const;
const STATE_WORDS = ["onTrack", "atRisk", "critical"] as const;
const THEME_WORDS = ["growth", "efficiency", "service"] as const;
const OKR_WORDS = ["markets", "revenue", "cycle", "cost", "satisfaction", "response"] as const;
const HEALTH = [61, 63, 62, 69, 75, Math.round(GOAL_SCORE)];
const MONTHS = ["Mar", "Apr", "May", "Jun", "Jul", "Aug"];

/** Links from the goal down to the results, with the level each belongs to and half the height of the cards it joins. */
const LINKS: readonly { from: Vector3; to: Vector3; level: number; a: number; b: number }[] = [
  ...THEMES.map((to) => ({ from: ROOT, to, level: 0, a: 0.44, b: 0.4 })),
  ...OKRS.map((to, i) => ({ from: THEMES[Math.floor(i / 2)]!, to, level: 1, a: 0.4, b: 0.4 })),
  ...CARDS.map((to, i) => ({ from: OKRS[i]!, to, level: 2, a: 0.4, b: 0.33 })),
  ...RESULTS.map((to, i) => ({ from: CARDS[i]!, to, level: 3, a: 0.33, b: 0 })),
];

/** The links draw downwards; then the results land and the scores roll back up, level by level, to the goal. */
const DRAW: readonly (readonly [number, number])[] = [
  [0.28, 0.38],
  [0.35, 0.45],
  [0.42, 0.5],
  [0.48, 0.55],
];
const RISE = { projects: [0.44, 0.56], results: [0.56, 0.74], okrs: [0.66, 0.8], themes: [0.76, 0.88], goal: [0.84, 1] } as const;

type Span = readonly [number, number];
const during = ([from, to]: Span) => smooth(part(anim(1), from, to));
/** A figure that is unknown until its moment, then counts up. */
const counted = (value: number, span: Span) => () => {
  const k = during(span);
  return k <= 0 ? null : value * k;
};

const stateOf = (value: number) => (value >= TARGET ? "green" : value >= 70 ? "amber" : "red");

/** The mess before STRATA: the same every visit, different for every piece. */
const strewn = (i: number) => {
  const r = (n: number) => {
    const x = Math.sin((i + 1) * 127.1 + n * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    x: (r(1) - 0.5) * 7,
    y: -3 + r(2) * 6.4,
    z: -1.6 + r(3) * 3.2,
    rx: (r(4) - 0.5) * 1.5,
    ry: (r(5) - 0.5) * 1.7,
    rz: (r(6) - 0.5) * 1.6,
  };
};

const BAR_MARGIN = 0.12;

/** A score with its name and a bar that takes the colour of its state. */
function Score({ name, value, span, w, h, size }: {
  readonly name: string;
  readonly value: number;
  readonly span: Span;
  readonly w: number;
  readonly h: number;
  readonly size: number;
}) {
  const fill = useRef<Mesh>(null);
  const edge = useRef<Mesh>(null);
  const track = w - BAR_MARGIN * 2;
  useFrame(() => {
    const k = during(span);
    const share = Math.max(0.001, (value / 100) * k);
    if (fill.current) {
      fill.current.visible = k > 0;
      fill.current.scale.x = share;
      fill.current.position.x = lead(-track / 2 + (track * share) / 2);
    }
    if (edge.current) edge.current.material = k > 0.9 ? mat[stateOf(value)] : mat.dim;
  });
  const left = lead(-w / 2 + BAR_MARGIN - 0.02);
  const align = story.rtl ? "end" : "start";
  return (
    <>
      <mesh geometry={rbox(w, h, 0.14, 0.07)} material={mat.tile} />
      <mesh ref={edge} geometry={rbox(w - 0.16, 0.035, 0.03, 0.01)} material={mat.dim} position={[0, h / 2 - 0.035, 0.06]} />
      <Label text={name} size={size} color="#c3c5c9" align={align} at={[left, h / 2 - 0.2, 0.08]} />
      <Count value={counted(value, span)} suffix="%" size={size * 1.75} align={align} at={[left, -0.06, 0.08]} />
      <mesh geometry={rbox(track, 0.06, 0.015, 0.02)} material={mat.dim} position={[0, -h / 2 + 0.12, 0.07]} />
      <mesh ref={fill} geometry={rbox(track, 0.06, 0.03, 0.02)} material={mat[stateOf(value)]} position={[0, -h / 2 + 0.12, 0.08]} />
    </>
  );
}

/** The projects under one objective: how many, and how they split between on track, at risk and critical. */
function ProjectCount({ split, count }: { readonly split: readonly number[]; readonly count: number }) {
  const track = 1.24 - BAR_MARGIN * 2;
  const parts = useRef<(Mesh | null)[]>([]);
  useFrame(() => {
    const k = during(RISE.projects);
    let from = -track / 2;
    split.forEach((n, i) => {
      const mesh = parts.current[i];
      const width = Math.max(0.001, (n / count) * track * k);
      if (mesh) {
        mesh.visible = k > 0;
        mesh.scale.x = width;
        mesh.position.x = lead(from + width / 2);
      }
      from += width;
    });
  });
  return (
    <>
      <mesh geometry={rbox(1.24, 0.66, 0.12, 0.06)} material={mat.glass} />
      <Count value={counted(count, RISE.projects)} size={0.145} align={story.rtl ? "end" : "start"} at={[lead(-0.52), 0.1, 0.07]} />
      <Label text="projects" size={0.082} color="#a9abaf" align={story.rtl ? "start" : "end"} at={[lead(0.53), 0.09, 0.07]} />
      <mesh geometry={rbox(track, 0.08, 0.015, 0.005)} material={mat.dim} position={[0, -0.17, 0.06]} />
      {split.map((_, i) => (
        <mesh key={i} ref={(m) => void (parts.current[i] = m)} material={mat[STATES[i]!]} position={[0, -0.17, 0.075]}>
          <boxGeometry args={[1, 0.08, 0.03]} />
        </mesh>
      ))}
    </>
  );
}

const DONUT = 0.42;
const DONUT_FROM = 0.78;

/** All the projects at once: a ring split by state, with the count behind each part of it. */
function StatusRing() {
  const arcs = useMemo(() => {
    let start = Math.PI / 2;
    return TOTALS.map((n) => {
      const sweep = (n / ALL) * Math.PI * 2;
      const arc = ringPart(DONUT, DONUT * 0.314, 0.14, start - 0.02, sweep - 0.04);
      start -= sweep;
      return arc;
    });
  }, []);
  useEffect(() => () => arcs.forEach((arc) => arc.dispose()), [arcs]);
  useFrame(() => arcs.forEach((arc, i) => sweepTo(arc, during([DONUT_FROM + i * 0.05, DONUT_FROM + 0.1 + i * 0.05]))));
  const span: Span = [DONUT_FROM, 0.96];
  const start = story.rtl ? "end" : "start";
  const end = story.rtl ? "start" : "end";
  return (
    <>
      <group position={[lead(-1.18), -0.1, 0.08]}>
        {arcs.map((arc, i) => (
          <mesh key={i} geometry={arc} material={mat[STATES[i]!]} scale={[story.rtl ? -1 : 1, 1, 1]} />
        ))}
        <Count value={counted(ALL, span)} size={0.16} align="center" at={[0, 0.05, 0]} />
        <Label text="projects" size={0.07} color="#a9abaf" align="center" at={[0, -0.13, 0]} />
      </group>
      {TOTALS.map((n, i) => (
        <group key={i} position={[0, 0.2 - i * 0.29, 0.02]}>
          <mesh geometry={rbox(0.1, 0.1, 0.04, 0.02)} material={mat[STATES[i]!]} position={[lead(-0.38), 0, 0]} />
          <Label text={STATE_WORDS[i]!} size={0.095} color="#cecfd2" align={start} at={[lead(-0.27), 0, 0]} />
          <Count value={counted(n, span)} size={0.115} align={end} at={[lead(1.12), 0, 0]} />
          <Count value={counted((n / ALL) * 100, span)} suffix="%" size={0.115} color="#a9abaf" align={end} at={[lead(1.72), 0, 0]} />
        </group>
      ))}
    </>
  );
}

/**
 * Beat 1, STRATA. It opens on the mess: goals, objectives and projects strewn about among loose papers, and every
 * figure a question mark. Then each piece finds its place and the links draw from the goal down to the results. The
 * results land against their target, and the scores roll back up, level by level, until the goal has its answer.
 */
export function Tree() {
  const levels = useRef<(Group | null)[]>([]);
  const whole = useRef<Group>(null);
  const papers = useRef<Group>(null);
  const board = useRef<Group>(null);

  const links = useMemo(
    () =>
      LINKS.map(({ from, to, level, a: above, b: below }) => {
        const start = new Vector3(lead(from.x), from.y - above, from.z + 0.02);
        const end = new Vector3(lead(to.x), to.y + below, to.z + 0.02);
        const drop = (start.y - end.y) * 0.6;
        const curve = new CubicBezierCurve3(
          start,
          start.clone().add(new Vector3(0, -drop, 0)),
          end.clone().add(new Vector3(0, drop, 0)),
          end,
        );
        return { geometry: tubeAlong(curve, 0.016, 28), level };
      }),
    [],
  );
  const critical = useMemo(() => mat.red.clone() as MeshStandardMaterial, []);
  useEffect(
    () => () => {
      critical.dispose();
      links.forEach((link) => link.geometry.dispose());
    },
    [links, critical],
  );

  useFrame((state) => {
    if (whole.current) whole.current.visible = story.t > 0.5;
    const a = anim(1);
    const order = smooth(part(a, 0, 0.3));
    links.forEach(({ geometry, level }) => reveal(geometry, during(DRAW[level]!)));
    let n = 0;
    levels.current.forEach((group) => {
      group?.children.forEach((child) => {
        const home = HOMES[n]!;
        const lost = strewn(n++);
        child.position.set(lerp(lost.x, lead(home.x), order), lerp(lost.y, home.y, order), lerp(lost.z, home.z, order));
        child.rotation.set(lost.rx * (1 - order), lost.ry * (1 - order), lost.rz * (1 - order));
      });
    });
    if (board.current) {
      const up = during([0.42, 0.56]);
      board.current.visible = up > 0.01;
      board.current.position.y = -(1 - up) * 0.8;
      board.current.scale.setScalar(Math.max(0.001, 0.9 + up * 0.1));
    }
    // The one result that needs attention keeps a slow pulse, so the eye finds it.
    critical.emissiveIntensity = story.reduced ? 0.15 : 0.2 + Math.sin(state.clock.elapsedTime * 2.6) * 0.15;
    papers.current?.children.forEach((paper, i) => {
      const lost = strewn(i + 40);
      const gone = smooth(part(a, 0.02 + i * 0.02, 0.26 + i * 0.02));
      paper.position.set(lost.x * (1 + gone * 0.4), lost.y - gone * 5, lost.z + 0.6);
      paper.rotation.set(lost.rx + gone, lost.ry, lost.rz);
      paper.visible = gone < 0.98;
    });
  });

  const shade = (value: number, i: number) => {
    const state = stateOf(value >= MEASURED[i]! - 0.5 ? MEASURED[i]! : value);
    return state === "red" ? critical : mat[state];
  };

  return (
    <group ref={whole} position={[STATION[1]![0], STATION[1]![1], STATION[1]![2]]}>
      <group ref={papers}>
        {Array.from({ length: 9 }, (_, i) => (
          <Sheet key={i} w={0.7} h={0.94} />
        ))}
      </group>
      {links.map((link, i) => (
        <mesh key={i} geometry={link.geometry} material={link.level === 3 ? mat.green : mat.thread} />
      ))}

      <group ref={(g) => void (levels.current[0] = g)}>
        <group position={ROOT}>
          <mesh geometry={rbox(3, 0.88, 0.2, 0.12)} material={mat.violet} />
          <Label text="goal" size={0.125} weight={600} color="#18191a" align={story.rtl ? "end" : "start"} at={[lead(-1.34), 0.16, 0.12]} />
          <Label text="health" size={0.092} color="#352c63" align={story.rtl ? "end" : "start"} at={[lead(-1.34), -0.17, 0.12]} />
          <Count value={counted(GOAL_SCORE, RISE.goal)} suffix="%" size={0.32} align={story.rtl ? "start" : "end"} color="#18191a" at={[lead(1.38), 0, 0.12]} />
        </group>
      </group>
      <group ref={(g) => void (levels.current[1] = g)}>
        {THEMES.map((p, i) => (
          <group key={i} position={p}>
            <Score name={THEME_WORDS[i]!} value={THEME_SCORE[i]!} span={RISE.themes} w={2.1} h={0.8} size={0.115} />
          </group>
        ))}
      </group>
      <group ref={(g) => void (levels.current[2] = g)}>
        {OKRS.map((p, i) => (
          <group key={i} position={p}>
            <Score name={OKR_WORDS[i]!} value={MEASURED[i]!} span={RISE.okrs} w={1.24} h={0.8} size={0.098} />
          </group>
        ))}
      </group>
      <group ref={(g) => void (levels.current[3] = g)}>
        {CARDS.map((p, i) => (
          <group key={i} position={p}>
            <ProjectCount split={SPLIT[i]!} count={COUNTS[i]!} />
          </group>
        ))}
      </group>

      <group ref={board}>
        <mesh geometry={rbox(8.2, 3.06, 0.1, 0.1)} material={mat.frame} position={[0, -2.93, -0.13]} />
        <mesh geometry={rbox(8.1, 2.96, 0.12, 0.09)} material={mat.glass} position={[0, -2.93, -0.1]} />
        <Label text="kpiTitle" size={0.1} weight={600} align={story.rtl ? "end" : "start"} at={[lead(-3.92), -1.62, 0]} />
        <Label text="target" size={0.09} color="#e6e7ea" align={story.rtl ? "start" : "end"} at={[lead(3.92), -1.62, 0]} />
        <group position={[0, -2.74, 0]}>
          <Bars
            beat={1}
            window={RISE.results}
            to={MEASURED}
            max={100}
            w={COLUMN * 6}
            h={0.8}
            suffix="%"
            size={0.115}
            target={TARGET}
            labels={OKR_WORDS}
            shade={shade}
          />
        </group>
        <group position={[lead(-2.1), -3.68, 0]}>
          <mesh geometry={rbox(3.76, 1.34, 0.03, 0.06)} material={mat.tile} position={[0, 0, -0.03]} />
          <Label text="status" size={0.09} weight={600} align={story.rtl ? "end" : "start"} at={[lead(-1.76), 0.52, 0]} />
          <StatusRing />
        </group>
        <group position={[lead(1.98), -3.68, 0]}>
          <mesh geometry={rbox(4, 1.34, 0.03, 0.06)} material={mat.tile} position={[0, 0, -0.03]} />
          <Label text="healthTrend" size={0.09} weight={600} align={story.rtl ? "end" : "start"} at={[lead(-1.88), 0.52, 0]} />
          <group position={[0, -0.42, 0]}>
            <Trend beat={1} window={[0.8, 1]} values={HEALTH} min={50} max={95} w={3.7} h={0.66} suffix="%" labels={MONTHS} size={0.11} />
          </group>
        </group>
      </group>
    </group>
  );
}
