import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { ArcCurve, Color, CubicBezierCurve3, type Group, type Mesh, type MeshStandardMaterial, Vector3 } from "three";

import { anim, lerp, litModule, part, smooth, STATION, story } from "@/story/story";

import { bar, mat, rbox, reveal, tone, tubeAlong, tubeThrough } from "../kit";
import { Sheet } from "./sheet";

const bend = (x: number) => -x * x * 0.05;
const node = (x: number, y: number): Vector3 => new Vector3(x, y, bend(x));

const ROOT = node(0, 2.55);
const THEMES = [-2.2, 0, 2.2].map((x) => node(x, 1.38));
const LEAF_X = [-2.75, -1.65, -0.55, 0.55, 1.65, 2.75];
const OKRS = LEAF_X.map((x) => node(x, 0.28));
const CARDS = LEAF_X.map((x) => node(x, -0.86));
const KPIS = LEAF_X.map((x) => new Vector3(x * 0.42 + 0.35, -1.2, 0.1));

/** Every link of the tree, with the level it belongs to: goal to theme, theme to OKR, OKR to project, project to KPI. */
const LINKS: readonly { from: Vector3; to: Vector3; level: number }[] = [
  ...THEMES.map((to) => ({ from: ROOT, to, level: 0 })),
  ...OKRS.map((to, i) => ({ from: THEMES[Math.floor(i / 2)]!, to, level: 1 })),
  ...CARDS.map((to, i) => ({ from: OKRS[i]!, to, level: 2 })),
  ...KPIS.map((to, i) => ({ from: CARDS[i]!, to, level: 3 })),
];

const WINDOW: readonly (readonly [number, number])[] = [
  [0.3, 0.44],
  [0.4, 0.54],
  [0.5, 0.64],
  [0.6, 0.76],
];
const MEASURED = [0.82, 0.64, 0.9, 0.55, 0.76, 0.7];
const SEGMENTS = 9;
const quiet = new Color(tone.dim);
const visited = new Color(0x803fa5);
const lit = new Color(tone.violet);

const HOMES = [ROOT, ...THEMES, ...OKRS, ...CARDS];
/** The share of work on track, needing attention and critical, as the results dashboard shows it. */
const SHARE = [0.68, 0.22, 0.1];
const TONES = ["green", "amber", "red"] as const;
const STATUS = ["green", "green", "amber", "green", "red", "green"] as const;

/** The mess before STRATA: the same every visit, different for every piece. */
const strewn = (i: number) => {
  const r = (n: number) => {
    const x = Math.sin((i + 1) * 127.1 + n * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    x: (r(1) - 0.5) * 6.6,
    y: -2 + r(2) * 5,
    z: -1.6 + r(3) * 3.2,
    rx: (r(4) - 0.5) * 2.2,
    ry: (r(5) - 0.5) * 2.6,
    rz: (r(6) - 0.5) * 2,
  };
};

/**
 * Beats 1 and 2, STRATA. It opens on the mess: goals, projects, measures and loose papers strewn about with nothing
 * joined up. Then every piece finds its place, the links draw from the goal down to measured results, the results land on a
 * dashboard that shows what is on track, at risk and critical, and a dial of nine segments around the base lights one module at a time.
 */
export function Tree() {
  const levels = useRef<(Group | null)[]>([]);
  const dial = useRef<Group>(null);
  const whole = useRef<Group>(null);
  const papers = useRef<Group>(null);
  const board = useRef<Group>(null);
  const shares = useRef<(Mesh | null)[]>([]);
  const results = useRef<(Mesh | null)[]>([]);

  const links = useMemo(
    () =>
      LINKS.map(({ from, to, level }) => {
        const drop = (from.y - to.y) * 0.55;
        const a = from.clone().add(new Vector3(0, -0.24, 0.02));
        const b = to.clone().add(new Vector3(0, 0.24, 0.02));
        const curve = new CubicBezierCurve3(
          a,
          a.clone().add(new Vector3(0, -drop, 0)),
          b.clone().add(new Vector3(0, drop, 0)),
          b,
        );
        return { geometry: tubeAlong(curve, 0.016, 28), level };
      }),
    [],
  );
  const gauge = useMemo(() => {
    const curve = new ArcCurve(0, 0, 0.42, Math.PI * 1.25, -Math.PI * 0.25, true);
    return tubeThrough(
      curve.getPoints(32).map((p) => new Vector3(p.x, p.y, 0)),
      0.06,
      56,
    );
  }, []);
  const arcs = useMemo(
    () =>
      Array.from({ length: SEGMENTS }, (_, i) => {
        const step = (Math.PI * 2) / SEGMENTS;
        const start = Math.PI * 0.5 + i * step + 0.05;
        const curve = new ArcCurve(0, 0, 4.5, start, start + step - 0.1, false);
        const geometry = tubeThrough(
          curve.getPoints(16).map((p) => new Vector3(p.x, 0, -p.y)),
          0.06,
          24,
        );
        const material = mat.dim.clone() as MeshStandardMaterial;
        const mid = start + step / 2 - 0.05;
        return { geometry, material, x: Math.cos(mid) * 4.5, z: -Math.sin(mid) * 4.5, turn: mid };
      }),
    [],
  );

  const status = useMemo(() => {
    const make = (colour: number) => {
      const material = mat.green.clone() as MeshStandardMaterial;
      material.color.set(colour);
      material.emissive.set(colour);
      return material;
    };
    return { green: mat.green, amber: make(0xeed12b), red: make(0xf87168) };
  }, []);

  useEffect(
    () => () => {
      status.amber.dispose();
      status.red.dispose();
      links.forEach((link) => link.geometry.dispose());
      gauge.dispose();
      arcs.forEach((arc) => {
        arc.geometry.dispose();
        arc.material.dispose();
      });
    },
    [links, gauge, arcs, status],
  );

  useFrame(() => {
    if (whole.current) whole.current.visible = story.t > 0.5;
    const a = anim(1);
    const order = smooth(part(a, 0, 0.32));
    links.forEach(({ geometry, level }) => {
      const [from, to] = WINDOW[level]!;
      reveal(geometry, smooth(part(a, from, to)));
    });
    let n = 0;
    levels.current.forEach((group) => {
      group?.children.forEach((child) => {
        const home = HOMES[n]!;
        const lost = strewn(n++);
        child.position.set(lerp(lost.x, home.x, order), lerp(lost.y, home.y, order), lerp(lost.z, home.z, order));
        child.rotation.set(lost.rx * (1 - order), lost.ry * (1 - order), lost.rz * (1 - order));
      });
    });
    const read = smooth(part(a, 0.8, 1));
    reveal(gauge, read * 0.74);
    if (board.current) {
      const up = smooth(part(a, 0.5, 0.72));
      board.current.scale.setScalar(Math.max(0.001, up));
      board.current.position.y = -2.35 - (1 - up) * 0.6;
    }
    shares.current.forEach((mesh, i) => {
      if (!mesh) return;
      const v = Math.max(0.001, SHARE[i]! * read);
      mesh.scale.x = v;
      mesh.position.x = -2.05 + (1.5 * v) / 2;
    });
    results.current.forEach((mesh, i) => {
      if (mesh) mesh.scale.y = Math.max(0.001, MEASURED[i]! * 1.05 * smooth(part(a, 0.78 + i * 0.02, 0.96 + i * 0.007)));
    });
    if (papers.current) {
      papers.current.children.forEach((paper, i) => {
        const lost = strewn(i + 40);
        const gone = smooth(part(a, 0.05 + i * 0.03, 0.4 + i * 0.03));
        paper.position.set(lost.x * (1 + gone * 0.4), lost.y - gone * 5, lost.z + 0.6);
        paper.rotation.set(lost.rx + gone, lost.ry, lost.rz);
        paper.visible = gone < 0.98;
      });
    }

    const current = litModule(story.t);
    const shown = smooth(part(anim(2), 0, 0.12));
    if (dial.current) {
      dial.current.visible = shown > 0.01;
      dial.current.scale.setScalar(0.9 + shown * 0.1);
    }
    arcs.forEach(({ material }, i) => {
      const target = i === current ? lit : current > i || (current === -1 && story.t > 3) ? visited : quiet;
      material.color.lerp(target, 0.18);
      material.emissive.copy(material.color);
      material.emissiveIntensity = i === current ? 0.9 : 0.25;
    });
  });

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
          <mesh geometry={rbox(1.5, 0.52, 0.2, 0.1)} material={mat.violet} />
          <mesh geometry={rbox(0.8, 0.07, 0.03, 0.02)} material={mat.paper} position={[0, 0, 0.11]} />
        </group>
      </group>
      <group ref={(g) => void (levels.current[1] = g)}>
        {THEMES.map((p, i) => (
          <group key={i} position={p}>
            <mesh geometry={rbox(1.2, 0.46, 0.16, 0.08)} material={mat.glass} />
            <mesh geometry={rbox(0.06, 0.3, 0.03, 0.02)} material={mat.violet} position={[-0.47, 0, 0.09]} />
            <mesh geometry={rbox(0.62, 0.06, 0.03, 0.02)} material={mat.paper} position={[-0.02, 0.05, 0.09]} />
            <mesh geometry={rbox(0.4, 0.04, 0.03, 0.01)} material={mat.dim} position={[-0.13, -0.09, 0.09]} />
          </group>
        ))}
      </group>
      <group ref={(g) => void (levels.current[2] = g)}>
        {OKRS.map((p, i) => (
          <group key={i} position={p}>
            <mesh geometry={rbox(0.94, 0.4, 0.14, 0.07)} material={mat.tile} />
            <mesh geometry={rbox(0.1, 0.1, 0.03, 0.05)} material={mat.sky} position={[-0.32, 0.05, 0.08]} />
            <mesh geometry={rbox(0.44, 0.05, 0.03, 0.01)} material={mat.paper} position={[0.06, 0.05, 0.08]} />
            <mesh geometry={rbox(0.7, 0.035, 0.03, 0.01)} material={mat.dim} position={[0, -0.1, 0.08]} />
          </group>
        ))}
      </group>
      <group ref={(g) => void (levels.current[3] = g)}>
        {CARDS.map((p, i) => (
          <group key={i} position={p}>
            <mesh geometry={rbox(0.9, 0.46, 0.12, 0.06)} material={mat.glass} />
            <mesh geometry={rbox(0.74, 0.05, 0.03, 0.01)} material={mat.blue} position={[0, 0.14, 0.07]} />
            <mesh geometry={rbox(0.5, 0.04, 0.03, 0.01)} material={mat.paper} position={[-0.12, 0.01, 0.07]} />
            <mesh geometry={rbox(0.62, 0.03, 0.03, 0.01)} material={mat.dim} position={[-0.06, -0.11, 0.07]} />
          </group>
        ))}
      </group>
      <group ref={board} position={[0, -2.35, 0.1]}>
        <mesh geometry={rbox(6.5, 1.92, 0.1, 0.1)} material={mat.frame} position={[0, 0, -0.03]} />
        <mesh geometry={rbox(6.4, 1.84, 0.14, 0.09)} material={mat.glass} />
        {SHARE.map((_, i) => (
          <group key={i} position={[0, 0.48 - i * 0.48, 0.09]}>
            <mesh geometry={rbox(0.16, 0.16, 0.03, 0.05)} material={status[TONES[i]!]} position={[-2.86, 0, 0]} />
            <mesh geometry={rbox(0.44, 0.05, 0.02, 0.01)} material={mat.paper} position={[-2.46, 0, 0]} />
            <mesh geometry={rbox(1.5, 0.1, 0.015, 0.02)} material={mat.dim} position={[-1.3, 0, 0]} />
            <mesh
              ref={(m) => void (shares.current[i] = m)}
              geometry={rbox(1.5, 0.1, 0.03, 0.02)}
              material={status[TONES[i]!]}
            />
          </group>
        ))}
        <mesh geometry={rbox(2.7, 1.5, 0.03, 0.05)} material={mat.tile} position={[0.92, 0, 0.07]} />
        {LEAF_X.map((x, i) => (
          <mesh
            key={i}
            ref={(m) => void (results.current[i] = m)}
            geometry={bar(0.24, 0.12)}
            material={status[STATUS[i]!]}
            position={[x * 0.42 + 0.92, -0.62, 0.14]}
          />
        ))}
        <mesh geometry={rbox(2.5, 0.016, 0.02, 0.005)} material={mat.paper} position={[0.92, 0.27, 0.2]} />
        <group position={[2.72, -0.08, 0.1]}>
          <mesh geometry={gauge} material={mat.green} />
          <mesh geometry={rbox(0.3, 0.1, 0.02, 0.02)} material={mat.paper} />
        </group>
      </group>

      <group ref={dial} position={[0, -3.1, 0]}>
        {arcs.map((arc, i) => (
          <group key={i}>
            <mesh geometry={arc.geometry} material={arc.material} />
            <mesh
              geometry={rbox(0.5, 0.05, 0.22, 0.02)}
              material={arc.material}
              position={[arc.x * 0.9, 0, arc.z * 0.9]}
              rotation={[0, arc.turn + Math.PI / 2, 0]}
            />
          </group>
        ))}
      </group>
    </group>
  );
}
