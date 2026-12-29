import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { DoubleSide, type Group, type Mesh, MeshBasicMaterial } from "three";

import { lerp, span, story } from "@/story/story";

import { Chip, type ChipTone } from "./chip";
import { Count } from "./count";
import { mat, rbox, tone } from "./kit";
import { Label } from "./label";
import { goalAt, measureSpot, turned } from "./places";
import { Ribbon, through } from "./ribbon";
import { words } from "./words";

const WIDE = 2.06;
const TALL = 1.3;

type Status = "off" | "risk" | "late" | "good";
const LOOK: Record<Status, { readonly chip: ChipTone; readonly line: "red" | "amber" | "green" }> = {
  off: { chip: "bad", line: "red" },
  late: { chip: "bad", line: "red" },
  risk: { chip: "warn", line: "amber" },
  good: { chip: "good", line: "green" },
};

/** One measure from each STRATA area: its status, its recent trend, and where it lies in the mess. */
const LIST: readonly { readonly status: Status; readonly trend: readonly number[]; readonly mess: readonly [number, number, number, number] }[] = [
  { status: "off", trend: [2, 3, 3, 5, 6, 8], mess: [0.5, 0.35, 0.75, -0.16] },
  { status: "good", trend: [2, 3, 5, 5, 7, 8], mess: [-1.75, 1.9, 0.1, 0.24] },
  { status: "off", trend: [8, 7, 7, 5, 4, 2], mess: [1.95, 1.75, 0.3, -0.3] },
  { status: "risk", trend: [6, 7, 5, 6, 4, 5], mess: [-1.2, 0.75, 0.45, -0.32] },
  { status: "late", trend: [1, 2, 4, 4, 6, 8], mess: [2.15, -0.45, 0.2, 0.34] },
  { status: "late", trend: [3, 3, 5, 6, 6, 8], mess: [-2.1, -0.75, 0.25, 0.14] },
  { status: "good", trend: [5, 6, 7, 7, 8, 8], mess: [0.95, -1.55, 0.5, -0.12] },
  { status: "risk", trend: [4, 6, 5, 5, 4, 4], mess: [-0.75, -2.15, 0.15, 0.3] },
  { status: "good", trend: [7, 6, 5, 3, 3, 2], mess: [-0.2, 2.65, 0.35, 0.1] },
];

const placed = (n: number, t: number): number => span(t, 0.78 + n * 0.045, 1.08 + n * 0.045);

function Measure({ n }: { readonly n: number }) {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const { scene, screen } = words();
  const item = LIST[n]!;
  const look = LOOK[item.status];
  const { name, value } = scene.measures[n]!;
  const group = useRef<Group>(null);
  const area = useRef<Group>(null);
  const spot = useRef({ x: 0, y: 0, scale: 1 });
  const chip = useMemo(() => [{ text: scene.status[item.status], tone: look.chip }], [scene, item, look]);
  const trend = useMemo(() => {
    const line = new Ribbon(40, 0.034);
    const height = through(item.trend);
    line.lay((k) => lead * (0.12 + k * 0.74), (k) => (height(k) - 5) * 0.052);
    return { line, material: new MeshBasicMaterial({ color: tone[look.line], side: DoubleSide }) };
  }, [item, look, lead]);
  useEffect(
    () => () => {
      trend.line.geometry.dispose();
      trend.material.dispose();
    },
    [trend],
  );

  useFrame((state) => {
    const card = group.current;
    if (!card) return;
    const { t } = story;
    card.visible = t < 2.1;
    if (!card.visible) return;
    const [mx, my, mz, tilt] = item.mess;
    const home = measureSpot(n);
    const k = placed(n, t);
    const loose = 1 - k;
    // The mess is falling into view as it arrives, and goes on slipping while the visitor scrolls.
    const fall = (1 - span(t, -0.5 - n * 0.02, 0.1 + n * 0.03)) * 1.2;
    const slip = t * loose;
    const time = story.reduced ? 0 : state.clock.elapsedTime;
    const spread = story.narrow ? 0.92 : 1;
    let x = lerp(mx * spread + Math.sin(n * 2.4) * slip * 0.35, home.x, k);
    let y = lerp(my + fall + Math.cos(n * 1.7) * slip * 0.3, home.y, k) + Math.sin(k * Math.PI) * 0.25;
    let size = lerp(1.06, home.size, k);
    let turnX = loose * Math.sin(n * 1.9 + t * 1.4) * 0.22;
    if (n === 0) {
      const flip = turned(t);
      turnX += flip * Math.PI;
      card.visible = flip < 0.5;
      if (t > 1.76) {
        const goal = goalAt(t, spot.current);
        x = goal.x;
        y = goal.y;
        size = (goal.scale / 0.42) * 1;
      }
    } else {
      // The other eight step back once the worst one is picked out.
      const gone = span(t, 1.76 + (n % 3) * 0.03, 2 + (n % 3) * 0.03);
      y -= gone * 1.4;
      size *= 1 - gone;
      card.visible = gone < 0.98;
    }
    card.position.set(x * lead, y + (time ? Math.sin(time * 0.8 + n * 1.3) * (0.02 + loose * 0.05) : 0), mz * loose + Math.sin(k * Math.PI) * 0.6);
    card.rotation.set(turnX, loose * Math.sin(n * 2.7 + t) * 0.3, loose * lead * (tilt + Math.sin(n + t * 1.8) * 0.1 + (time ? Math.sin(time * 0.6 + n) * 0.025 : 0)));
    card.scale.setScalar(Math.max(0.001, size));
    if (area.current) area.current.visible = k > 0.85;
  });

  return (
    <group ref={group}>
      <mesh geometry={rbox(WIDE, TALL, 0.1, 0.14)} material={mat.board} />
      <group ref={area} visible={false}>
        <Label text={screen.areas[n]!} size={0.076} color="soft" align={start} at={[-lead * 0.9, 0.47, 0.056]} />
      </group>
      <Label text={name} size={0.1} weight={600} align={start} at={[-lead * 0.9, 0.27, 0.056]} />
      <Label text={value} size={0.2} weight={650} align={start} at={[-lead * 0.9, -0.05, 0.056]} />
      <Chip states={chip} align={start} at={[-lead * 0.88, -0.42, 0.06]} />
      <mesh geometry={trend.line.geometry} material={trend.material} position={[0, -0.24, 0.056]} />
    </group>
  );
}

/** How many of the nine are in each state. The figures count up as the cards find their places. */
function Totals() {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const { scene } = words();
  const group = useRef<Group>(null);
  const kinds: readonly Status[] = ["off", "late", "risk", "good"];
  useFrame(() => {
    if (!group.current) return;
    const k = span(story.t, 1.0, 1.25) * (1 - span(story.t, 1.72, 1.86));
    group.current.visible = k > 0.01;
    group.current.scale.set(1, Math.max(0.001, k), 1);
  });
  const total = (kind: Status) => () => LIST.reduce((sum, item, n) => sum + (item.status === kind ? placed(n, story.t) : 0), 0);
  return (
    <group ref={group} position={[0, story.narrow ? 3.45 : 2.42, 0]} visible={false}>
      {kinds.map((kind, i) => (
        <group key={kind} position={[lead * (i - 1.5) * 1.64, 0, 0]}>
          <mesh geometry={rbox(1.52, 0.68, 0.1, 0.12)} material={mat.board} />
          <Count value={total(kind)} size={0.21} align={start} at={[-lead * 0.64, 0, 0.056]} />
          <Label text={scene.status[kind]} size={0.088} color="soft" align={start} at={[-lead * 0.3, -0.02, 0.056]} />
          <mesh geometry={rbox(0.05, 0.4, 0.02)} material={mat[LOOK[kind].line]} position={[-lead * 0.7, 0, 0.055]} />
        </group>
      ))}
    </group>
  );
}

/** The line from the first screen. It is a knot among the messy cards, and pulls straight as they find their places. */
function Knot() {
  const line = useMemo(() => new Ribbon(220, 0.036), []);
  const material = useMemo(() => new MeshBasicMaterial({ color: tone.sky, side: DoubleSide }), []);
  const mesh = useRef<Mesh>(null);
  const goal = useRef({ x: 0, y: 0, scale: 1 });
  useEffect(
    () => () => {
      line.geometry.dispose();
      material.dispose();
    },
    [line, material],
  );
  useFrame(() => {
    if (!mesh.current) return;
    mesh.current.visible = !story.narrow;
    const { t } = story;
    const tight = span(t, 0.8, 1.3);
    const picked = span(t, 1.8, 2.06);
    const end = lerp(2.7, goalAt(t, goal.current).y + 0.6, picked);
    const loose = 1 - tight;
    line.lay(
      (k) => {
        const in_ = Math.max(0, k - 0.22) / 0.78;
        return loose * Math.min(1, in_ * 4) * (Math.sin(in_ * 17 + t * 0.7) * 2.5 + Math.sin(in_ * 31) * 0.7);
      },
      (k) => {
        const straight = lerp(9, end, k);
        const in_ = Math.max(0, k - 0.22) / 0.78;
        const knotted = k < 0.22 ? lerp(9, 2.6, k / 0.22) : 2.6 - in_ * 4.6 + Math.sin(in_ * 23 + t * 0.5) * 1.1 * Math.min(1, in_ * 4);
        return lerp(knotted, straight, tight);
      },
    );
  });
  return <mesh ref={mesh} geometry={line.geometry} material={material} position={[0, 0, -0.3]} frustumCulled={false} />;
}

/** STRATA: nine measures, one from each of its areas, first as they are found and then in their places. */
export function Measures() {
  return (
    <>
      <Knot />
      <Totals />
      {LIST.map((_, n) => (
        <Measure key={n} n={n} />
      ))}
    </>
  );
}
