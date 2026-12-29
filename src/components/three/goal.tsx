import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";

import { doneAt, PIECES, span, story } from "@/story/story";

import { Count } from "./count";
import { mat, rbox, stretch, column } from "./kit";
import { Label } from "./label";
import { words } from "./words";

const WIDE = 5;
const TALL = 1.5;
const TRACK = 4.4;
const MONTHS = 8;
const STEP = 0.62;
const DAYS_30 = 2.1;

/** Where the goal hangs: in the middle of its chapter, then up out of the way of the work. */
export const goalAt = (t: number): { y: number; scale: number } => {
  const up = span(t, 0.78, 1.25);
  return { y: 1.35 + up * 0.95, scale: 1 - up * 0.12 };
};

/** The goal: the one card that stays from the first screen to the end of the story. */
export function Goal() {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const end = story.rtl ? "start" : "end";
  const { goal, screen } = words();
  const card = useRef<Group>(null);
  const progress = useRef<Group>(null);
  const fill = useRef<Mesh>(null);

  useFrame(() => {
    const at = goalAt(story.t);
    card.current?.position.set(0, at.y, 0.1);
    card.current?.scale.setScalar(at.scale);
    const shown = span(story.t, 1.9, 2.2);
    if (progress.current) {
      progress.current.visible = shown > 0.01;
      progress.current.scale.set(1, Math.max(0.001, shown), 1);
    }
    if (fill.current) {
      const part = Math.max(0.001, doneAt(story.t) / PIECES);
      fill.current.scale.x = part;
      fill.current.position.x = (-lead * TRACK * (1 - part)) / 2;
    }
  });

  return (
    <group ref={card}>
      <mesh geometry={rbox(WIDE, TALL, 0.16, 0.2)} material={mat.blue} />
      <Label text={goal.title} size={0.17} weight={600} color="onBlue" align={start} at={[-lead * 2.2, 0.42, 0.09]} />
      <Count value={() => 30} size={0.36} color="onBlue" align={start} at={[-lead * 2.2, -0.08, 0.09]} />
      <Label text={goal.unit} size={0.135} color="onBlue" align={start} at={[-lead * 1.32, -0.13, 0.09]} />
      <Label text={`${screen.target} 10`} size={0.135} color="onBlue" align={end} at={[lead * 2.2, -0.13, 0.09]} />
      <group ref={progress} position={[0, -0.52, 0.085]}>
        <mesh geometry={rbox(TRACK, 0.09, 0.02)} material={mat.sky} />
        <mesh ref={fill} geometry={rbox(TRACK, 0.09, 0.03)} material={mat.paper} position={[0, 0, 0.008]} />
      </group>
    </group>
  );
}

/** The gap the goal is about: today's thirty days beside the ten it should be, with the months still to fill. */
export function Gap() {
  const lead = story.rtl ? -1 : 1;
  const { screen } = words();
  const group = useRef<Group>(null);
  const today = useRef<Mesh>(null);
  const figure = useRef<Group>(null);
  const target = useRef<Group>(null);
  const dashes = 22;

  useFrame(() => {
    if (!group.current) return;
    const gone = span(story.t, 0.72, 1.02);
    group.current.visible = gone < 0.99;
    group.current.scale.set(1, Math.max(0.001, 1 - gone), 1);
    const tall = DAYS_30 * Math.max(0.02, span(story.t, -0.35, 0.3));
    if (today.current) stretch(today.current.geometry, tall);
    figure.current?.position.setY(tall + 0.2);
    target.current?.children.forEach((dash, i) => (dash.visible = span(story.t, 0.05, 0.5) * dashes > i));
  });

  const x = (month: number) => lead * (month - (MONTHS - 1) / 2) * STEP;
  return (
    <group ref={group} position={[0, -2.35, 0]}>
      {screen.months.map((month, i) => (
        <group key={month} position={[x(i), 0, 0]}>
          {i === 0 ? (
            <mesh ref={today} geometry={column(0.38, 0.3)} material={mat.blue} />
          ) : (
            <mesh geometry={rbox(0.38, 0.06, 0.3)} material={mat.dim} position={[0, 0.03, 0]} />
          )}
          <Label text={month} size={0.095} color="soft" align="center" at={[0, -0.24, 0.16]} />
        </group>
      ))}
      <group ref={figure} position={[x(0), DAYS_30 + 0.2, 0.16]}>
        <Label text="30" size={0.17} weight={650} align="center" />
      </group>
      <group ref={target} position={[0, DAYS_30 / 3, 0.2]}>
        {Array.from({ length: dashes }, (_, i) => (
          <mesh key={i} geometry={rbox(0.13, 0.034, 0.02)} material={mat.green} position={[x(0) + lead * (0.36 + i * 0.2), 0, 0]} />
        ))}
      </group>
      <Label text={`${screen.target} 10`} size={0.125} weight={600} color="good" align={story.rtl ? "start" : "end"} at={[x(MONTHS - 1) + lead * 0.2, DAYS_30 / 3 + 0.2, 0.2]} />
    </group>
  );
}
