import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, type Group } from "three";

import { jobMoved, jobs, lerp, ramp, span, story } from "@/story/story";

import { Count } from "./count";
import { mat, rbox, ringPart, rod, tone } from "./kit";
import { Label } from "./label";
import { Show } from "./show";
import { words } from "./words";

const COLUMN = 1.58;
const RISE = 0.36;
const x = (person: number) => (person - 1.5) * COLUMN;
/** The jobs that were late: the ones at the top of the tall piles. */
const late = (row: number) => row >= 5;

function Job({ i }: { readonly i: number }) {
  const lead = story.rtl ? -1 : 1;
  const job = jobs[i]!;
  const group = useRef<Group>(null);
  const face = useMemo(() => mat.blue.clone(), []);
  const [bad, calm] = useMemo(() => [new Color(tone.red), new Color(tone.blue)], []);
  useEffect(() => () => face.dispose(), [face]);
  useFrame(() => {
    if (!group.current) return;
    const { t } = story;
    // Each job drops onto its pile, then the late ones cross to whoever has room.
    const start = 8.04 + job.row * 0.022 + job.from * 0.01;
    const fallen = span(t, start, start + 0.12);
    const k = jobMoved(i, t);
    group.current.visible = fallen > 0.01;
    group.current.position.set(
      lead * lerp(x(job.from), x(job.to), k),
      lerp(job.row, job.toRow, k) * RISE + (1 - fallen) * 2.2 + Math.sin(k * Math.PI) * 0.55,
      Math.sin(k * Math.PI) * 0.7,
    );
    group.current.rotation.z = -lead * Math.sin(k * Math.PI) * 0.22;
    face.color.copy(late(job.row) ? bad : calm).lerp(calm, k);
  });
  return (
    <group ref={group} visible={false}>
      <mesh geometry={rbox(1.3, 0.3, 0.42, 0.08)} material={mat.board} />
      <mesh geometry={rbox(0.07, 0.16, 0.02)} material={face} position={[-lead * 0.53, 0, 0.215]} />
      <mesh geometry={rbox(0.5 + ((i * 7) % 4) * 0.11, 0.06, 0.01)} material={mat.dim} position={[-lead * (0.4 - (0.5 + ((i * 7) % 4) * 0.11) / 2), 0, 0.214]} />
    </group>
  );
}

/** Tasks: twenty small jobs land in uneven piles, then even out. */
export function Tasks() {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const { scene } = words();
  const held = (person: number) => () => jobs.reduce((sum, job, i) => {
    const k = jobMoved(i, story.t);
    const here = ramp(story.t, 8.1 + job.row * 0.022, 8.16 + job.row * 0.022);
    return sum + here * ((job.from === person ? 1 - k : 0) + (job.to === person ? k : 0));
  }, 0);
  const overdue = () => jobs.reduce((sum, job, i) => sum + (late(job.row) ? 1 - jobMoved(i, story.t) : 0), 0);
  return (
    <Show from={8} to={8.88} at={[0, -2.1, 0]}>
      {jobs.map((_, i) => (
        <Job key={i} i={i} />
      ))}
      {scene.people.map((name, person) => (
        <group key={name} position={[lead * x(person), -0.5, 0]}>
          <mesh geometry={rbox(1.46, 0.08, 0.6)} material={mat.lane} position={[0, 0.26, 0]} />
          <mesh geometry={rod(0.16, 0.03)} material={mat.frame} position={[-lead * 0.5, -0.12, 0.1]} rotation={[Math.PI / 2, 0, 0]} />
          <Label text={["SA", "OK", "LM", "FN"][person]!} size={0.075} weight={600} align="center" at={[-lead * 0.5, -0.12, 0.13]} />
          <Label text={name} size={0.115} weight={600} align={start} at={[-lead * 0.26, -0.12, 0.13]} />
          <Count value={held(person)} size={0.2} align="center" at={[lead * 0.52, -0.12, 0.13]} />
        </group>
      ))}
      <group position={[lead * 1.05, 3.1, 0]}>
        <mesh geometry={rbox(2, 0.62, 0.1, 0.12)} material={mat.board} />
        <Count value={overdue} size={0.23} align={start} at={[-lead * 0.82, 0, 0.056]} />
        <Label text={scene.overdue} size={0.12} color="soft" align={start} at={[-lead * 0.42, -0.02, 0.056]} />
      </group>
    </Show>
  );
}

const PAGES = 6;
const FOUND = 2;

function Page({ i }: { readonly i: number }) {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const { goal, scene } = words();
  const group = useRef<Group>(null);
  const mark = useRef<Group>(null);
  useFrame(() => {
    if (!group.current) return;
    const { t } = story;
    const spread = span(t, 9.02 + i * 0.02, 9.24 + i * 0.02);
    const found = span(t, 9.52, 9.76);
    const side = i - (PAGES - 1) / 2;
    const chosen = i === FOUND ? found : 0;
    const back = i === FOUND ? 0 : found;
    group.current.position.set(
      lead * lerp(side * 0.86 * spread, 0, chosen),
      lerp(-1.35 - back * 0.3, -1.3, chosen),
      lerp(-0.45 + i * 0.13 - back * 0.25, 1, chosen),
    );
    group.current.rotation.set(0, lead * lerp(0.3 * spread, 0, chosen), 0);
    group.current.scale.setScalar(1 + chosen * 0.12);
    if (mark.current) {
      const shown = span(t, 9.7, 9.84);
      mark.current.visible = shown > 0.01;
      mark.current.scale.x = Math.max(0.001, shown);
    }
  });
  const rows = [0.86, 0.94, 0.7, 0.9, 0.62];
  return (
    <group ref={group}>
      <mesh geometry={rbox(2.1, 2.7, 0.06, 0.12)} material={mat.board} />
      <Label text={goal.work[i]!} size={0.1} weight={600} align={start} at={[-lead * 0.88, 1.02, 0.036]} />
      <Label text={`PRM-${i + 1}`} size={0.085} color="soft" align={start} at={[-lead * 0.88, 0.8, 0.036]} />
      {rows.map((share, row) => (
        <mesh key={row} geometry={rbox(1.7 * share, 0.05, 0.01)} material={mat.dim} position={[-lead * 0.85 * (1 - share), 0.34 - row * 0.2, 0.034]} />
      ))}
      {i === FOUND ? (
        <group ref={mark} position={[-lead * 0.88, -0.93, 0]}>
          <mesh geometry={rbox(1.78, 0.36, 0.03, 0.06)} material={mat.sky} position={[lead * 0.88, 0, 0.03]} />
          <Label text={scene.found} size={0.066} weight={600} color="onTone" align="center" at={[lead * 0.88, 0, 0.05]} />
        </group>
      ) : null}
    </group>
  );
}

/** Folio: a question is typed, and the page that answers it comes forward from the others. */
export function Folio() {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const { scene } = words();
  const glass = useMemo(() => ringPart(0.11, 0.035, 0.03, 0, Math.PI * 2, 32), []);
  useEffect(() => () => glass.dispose(), [glass]);
  const typed = () => {
    const shown = Math.round(scene.query.length * ramp(story.t, 9.18, 9.46));
    return scene.query.slice(0, shown) + (shown < scene.query.length ? "|" : "");
  };
  return (
    <Show from={9} to={9.88}>
      <group position={[0, 0.95, 0.35]}>
        <mesh geometry={rbox(5.4, 0.62, 0.12, 0.14)} material={mat.board} />
        <mesh geometry={glass} material={mat.blue} position={[-lead * 2.36, 0.03, 0.08]} />
        <mesh geometry={rbox(0.15, 0.04, 0.03)} material={mat.blue} position={[-lead * 2.36 + 0.13, -0.1, 0.08]} rotation={[0, 0, -0.785]} />
        <Count value={typed} long size={0.14} align={start} at={[-lead * 2.1, 0, 0.066]} />
      </group>
      {Array.from({ length: PAGES }, (_, i) => (
        <Page key={i} i={i} />
      ))}
    </Show>
  );
}
