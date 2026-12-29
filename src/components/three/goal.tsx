import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

import { clamp01, DAYS, doneAt, lerp, monthAt, PIECES, span, story } from "@/story/story";

import { Chip } from "./chip";
import { Count } from "./count";
import { column, mat, rbox, stretch } from "./kit";
import { Label } from "./label";
import { goalAt, turned } from "./places";
import { words } from "./words";

const WIDE = 5;
const TALL = 1.5;
const TRACK = 4.4;

const latest = (t: number): number => {
  let days = DAYS[0]!;
  DAYS.forEach((value, i) => (days = lerp(days, value, monthAt(i, t))));
  return days;
};

/** The goal: the one card that stays to the end of the story. */
export function Goal() {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const end = story.rtl ? "start" : "end";
  const { goal, screen, scene } = words();
  const card = useRef<Group>(null);
  const progress = useRef<Group>(null);
  const fill = useRef<Mesh>(null);
  const spot = useRef({ x: 0, y: 0, scale: 1 });
  const states = useMemo(() => [{ text: scene.status.off, tone: "bad" }, { text: scene.status.risk, tone: "warn" }, { text: scene.status.good, tone: "good" }] as const, [scene]);

  useFrame(() => {
    if (!card.current) return;
    const at = goalAt(story.t, spot.current);
    const k = turned(story.t);
    card.current.visible = k > 0.5;
    card.current.position.set(at.x * lead, at.y, 0.1);
    card.current.scale.setScalar(at.scale);
    card.current.rotation.x = (1 - k) * -Math.PI;
    const shown = span(story.t, 3.9, 4.1) * (1 - span(story.t, 10, 10.1));
    if (progress.current) {
      progress.current.visible = shown > 0.01;
      progress.current.scale.set(1, Math.max(0.001, shown), 1);
    }
    if (fill.current) {
      const part = Math.max(0.001, clamp01(doneAt(story.t) / PIECES));
      fill.current.scale.x = part;
      fill.current.position.x = (-lead * TRACK * (1 - part)) / 2;
    }
  });

  return (
    <group ref={card} visible={false}>
      <mesh geometry={rbox(WIDE, TALL, 0.16, 0.2)} material={mat.blue} />
      <Label text={goal.title} size={0.17} weight={600} color="onBlue" align={start} at={[-lead * 2.2, 0.42, 0.09]} />
      <Count value={() => latest(story.t)} size={0.36} color="onBlue" align={start} at={[-lead * 2.2, -0.08, 0.09]} />
      <Label text={goal.unit} size={0.135} color="onBlue" align={start} at={[-lead * 1.32, -0.13, 0.09]} />
      <Label text={`${screen.target} 10`} size={0.135} color="onBlue" align={end} at={[lead * 2.2, -0.13, 0.09]} />
      <Chip states={states} now={() => (story.t > 10.5 ? 2 : story.t > 6.84 ? 1 : 0)} size={0.1} align={end} at={[lead * 2.2, 0.42, 0.1]} />
      <group ref={progress} position={[0, -0.52, 0.085]}>
        <mesh geometry={rbox(TRACK, 0.09, 0.02)} material={mat.sky} />
        <mesh ref={fill} geometry={rbox(TRACK, 0.09, 0.03)} material={mat.paper} position={[0, 0, 0.008]} />
      </group>
    </group>
  );
}

const STEP = 0.78;
const HIGH = 3;
const DASHES = 30;

function Month({ i, name }: { readonly i: number; readonly name: string }) {
  const bar = useMemo(() => column(0.5, 0.36), []);
  const figure = useRef<Group>(null);
  const days = DAYS[i]!;
  useFrame(() => {
    const k = monthAt(i, story.t);
    const tall = Math.max(0.03, (days / 30) * HIGH * k);
    stretch(bar, tall);
    if (!figure.current) return;
    figure.current.position.y = tall + 0.2;
    figure.current.visible = k > 0.4;
  });
  return (
    <group>
      <mesh geometry={bar} material={days <= 10 ? mat.green : mat.blue} />
      <group ref={figure} position={[0, 0, 0.19]}>
        <Label text={String(days)} size={0.155} weight={650} align="center" />
      </group>
      <Label text={name} size={0.1} color="soft" align="center" at={[0, -0.22, 0.19]} />
    </group>
  );
}

/** The result: the goal's days, month by month, down to the target. */
export function Result() {
  const lead = story.rtl ? -1 : 1;
  const { screen } = words();
  const group = useRef<Group>(null);
  const target = useRef<Group>(null);
  const x = (month: number) => lead * (month - 3.5) * STEP;
  useFrame(() => {
    if (!group.current) return;
    group.current.visible = story.t > 9.98;
    const drawn = span(story.t, 10, 10.3) * DASHES;
    target.current?.children.forEach((dash, i) => (dash.visible = i < drawn));
  });
  return (
    <group ref={group} position={[0, -2.75, 0]} visible={false}>
      {screen.months.map((name, i) => (
        <group key={name} position={[x(i), 0, 0]}>
          <Month i={i} name={name} />
        </group>
      ))}
      <group ref={target} position={[0, HIGH / 3, 0.22]}>
        {Array.from({ length: DASHES }, (_, i) => (
          <mesh key={i} geometry={rbox(0.13, 0.034, 0.02)} material={mat.green} position={[lead * (-3 + i * 0.207), 0, 0]} />
        ))}
      </group>
    </group>
  );
}
