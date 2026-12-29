import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferAttribute, BufferGeometry, Color, DoubleSide, type Group, MeshBasicMaterial } from "three";

import { clamp01, LANE, PIECES, type Place, placeOf, span, story } from "@/story/story";

import { goalAt } from "./goal";
import { mat, rbox, rod, tone } from "./kit";
import { Label } from "./label";
import { words } from "./words";

const WIDE = 1.92;
const TALL = 0.56;
const OWNERS = ["SA", "OK", "LM", "FN", "YH", "RB"];
const STEPS = 28;
const THICK = 0.034;

/** A line that bends to follow what it ties together: from the goal down to one piece of work. */
class Thread {
  readonly geometry = new BufferGeometry();
  private readonly points = new Float32Array((STEPS + 1) * 6);

  constructor() {
    const faces: number[] = [];
    for (let i = 0; i < STEPS; i++) faces.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    this.geometry.setAttribute("position", new BufferAttribute(this.points, 3));
    this.geometry.setIndex(faces);
  }

  tie(fromX: number, fromY: number, toX: number, toY: number, drawn: number): void {
    const bend = (fromY - toY) * 0.5;
    for (let i = 0; i <= STEPS; i++) {
      const k = (i / STEPS) * drawn;
      const r = 1 - k;
      const x = fromX * (r * r * r + 3 * r * r * k) + toX * (3 * r * k * k + k * k * k);
      const y = fromY * r * r * r + 3 * (fromY - bend) * r * r * k + 3 * (toY + bend) * r * k * k + toY * k * k * k;
      const dx = 6 * r * k * (toX - fromX);
      const dy = -3 * bend * r * r + 6 * (toY + bend - fromY + bend) * r * k - 3 * bend * k * k;
      const long = Math.hypot(dx, dy) || 1;
      const nx = ((-dy / long) * THICK) / 2;
      const ny = ((dx / long) * THICK) / 2;
      this.points.set([x + nx, y + ny, 0, x - nx, y - ny, 0], i * 6);
    }
    this.geometry.attributes.position!.needsUpdate = true;
  }
}

/** One piece of work. It is the same card from the moment it leaves the goal until it is done. */
function Piece({ n, title }: { readonly n: number; readonly title: string }) {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  /** On a phone a card carries only its name, larger. */
  const small = story.narrow;
  const group = useRef<Group>(null);
  const place = useRef<Place>({ x: 0, y: 0, z: 0, out: 0, state: 0 });
  const mark = useMemo(() => mat.dim.clone(), []);
  const tones = useMemo(() => [new Color(tone.dim), new Color(tone.blue), new Color(tone.green)] as const, []);
  const thread = useMemo(() => new Thread(), []);
  const line = useMemo(() => new MeshBasicMaterial({ color: tone.sky, side: DoubleSide }), []);
  useEffect(
    () => () => {
      mark.dispose();
      line.dispose();
      thread.geometry.dispose();
    },
    [mark, line, thread],
  );

  useFrame((state) => {
    const card = group.current;
    if (!card) return;
    const was = place.current.x;
    const at = placeOf(n, story.t, place.current);
    const time = story.reduced ? 0 : state.clock.elapsedTime;
    card.visible = at.out > 0.01;
    card.position.set(at.x * lead, at.y + (time ? Math.sin(time * 0.7 + n * 1.1) * 0.018 : 0), at.z);
    card.scale.setScalar(0.55 + at.out * 0.45);
    const lean = Math.max(-0.12, Math.min(0.12, (was - at.x) * 1.6)) * lead;
    card.rotation.z += (lean - card.rotation.z) * 0.12;
    card.rotation.y += (-lean * 1.6 - card.rotation.y) * 0.12;
    if (at.state <= 1) mark.color.copy(tones[0]).lerp(tones[1], at.state);
    else mark.color.copy(tones[1]).lerp(tones[2], at.state - 1);
    const goal = goalAt(story.t);
    const tied = clamp01(at.out * 1.4) * (1 - span(story.t, 1.84, 2.02));
    line.visible = tied > 0.01;
    if (line.visible) thread.tie(0, goal.y - 0.6, at.x * lead, at.y + TALL / 2 - 0.05, tied);
  });

  return (
    <>
      <mesh geometry={thread.geometry} material={line} position={[0, 0, -0.12]} frustumCulled={false} />
      <group ref={group}>
        <mesh geometry={rbox(WIDE, TALL, 0.1, 0.1)} material={mat.board} />
        <mesh geometry={rbox(0.06, 0.34, 0.02)} material={mark} position={[-lead * 0.84, 0, 0.055]} />
        <Label text={title} size={small ? 0.122 : 0.099} weight={600} align={start} at={[-lead * 0.77, small ? 0 : 0.085, 0.056]} />
        {small ? null : <Label text={`PRM-${n + 1}`} size={0.078} color="soft" align={start} at={[-lead * 0.77, -0.12, 0.056]} />}
        {small ? null : (
          <>
        <mesh geometry={rod(0.12, 0.02)} material={mat.frame} position={[lead * 0.76, -0.11, 0.055]} rotation={[Math.PI / 2, 0, 0]} />
        <Label text={OWNERS[n]!} size={0.062} weight={600} align="center" at={[lead * 0.76, -0.112, 0.07]} />
          </>
        )}
      </group>
    </>
  );
}

/** The board the pieces settle on: three lanes that rise behind them. */
function Board() {
  const lead = story.rtl ? -1 : 1;
  const { screen } = words();
  const group = useRef<Group>(null);
  useFrame(() => {
    if (!group.current) return;
    const k = span(story.t, 1.8, 2.14);
    group.current.visible = k > 0.01;
    group.current.scale.set(0.9 + k * 0.1, Math.max(0.001, k), 1);
  });
  return (
    <group ref={group} position={[0, -0.95, -0.2]}>
      {[screen.states.todo, screen.states.doing, screen.states.done].map((name, i) => (
        <group key={name} position={[(i - 1) * LANE * lead, 0, 0]}>
          <mesh geometry={rbox(LANE - 0.08, 4.5, 0.08, 0.14)} material={mat.lane} />
          <Label text={name} size={story.narrow ? 0.125 : 0.1} weight={600} color="soft" align={story.rtl ? "end" : "start"} at={[-lead * 0.92, 2.0, 0.05]} />
        </group>
      ))}
    </group>
  );
}

export function Work() {
  const { goal } = words();
  return (
    <>
      <Board />
      {Array.from({ length: PIECES }, (_, n) => (
        <Piece key={n} n={n} title={goal.work[n]!} />
      ))}
    </>
  );
}
