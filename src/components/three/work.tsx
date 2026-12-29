import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, DoubleSide, type Group, type Mesh, MeshBasicMaterial } from "three";

import { ARRIVED, clamp01, IDEA_X, ideaLift, ideaRow, LANE, lerp, PIECES, type Place, placeOf, ramp, rowY, SCORES, span, story, WEAK } from "@/story/story";

import { Chip } from "./chip";
import { Count } from "./count";
import { mat, rbox, rod, tone } from "./kit";
import { Label } from "./label";
import { goalAt } from "./places";
import { Ribbon } from "./ribbon";
import { Show } from "./show";
import { words } from "./words";

const WIDE = 1.92;
const TALL = 0.56;
const OWNERS = ["SA", "OK", "LM", "FN", "YH", "RB"];
/** Checks run on each piece: passed the first time, and in all. */
const CHECKS: readonly (readonly [number, number])[] = [[24, 24], [18, 18], [17, 20], [15, 15], [22, 22], [21, 21]];
const ALL = CHECKS.reduce((sum, [, all]) => sum + all, 0);

/** One piece of work. It is the same card from idea to live service. */
function Piece({ n, title }: { readonly n: number; readonly title: string }) {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const end = story.rtl ? "start" : "end";
  /** On a phone a card carries only its name, larger. */
  const small = story.narrow;
  const { scene } = words();
  const group = useRef<Group>(null);
  const code = useRef<Group>(null);
  const name = useRef<Group>(null);
  const owner = useRef<Group>(null);
  const place = useRef<Place>({ x: 0, y: 0, z: 0, out: 0, state: 0, size: 1, flip: 0 });
  const goal = useRef({ x: 0, y: 0, scale: 1 });
  const lean = useRef(0);
  const mark = useMemo(() => mat.dim.clone(), []);
  const tones = useMemo(() => [new Color(tone.dim), new Color(tone.blue), new Color(tone.green), new Color(tone.red)] as const, []);
  const thread = useMemo(() => new Ribbon(28, 0.034), []);
  const line = useMemo(() => new MeshBasicMaterial({ color: tone.sky, side: DoubleSide }), []);
  const results = useMemo(
    () => [
      { text: scene.status.pass, tone: "good" } as const,
      { text: scene.status.fail, tone: "bad" } as const,
      { text: scene.status.critical, tone: "bad" } as const,
      { text: scene.status.fixed, tone: "good" } as const,
    ],
    [scene],
  );
  useEffect(
    () => () => {
      mark.dispose();
      line.dispose();
      thread.geometry.dispose();
    },
    [mark, line, thread],
  );

  const result = (): number => {
    const { t } = story;
    if (t > 5.9 && !(n === WEAK && t > 7.1)) return -1;
    if (t > 7.1) return t > 7.66 ? 3 : 2;
    if (place.current.flip < 0.5) return -1;
    return n === WEAK && place.current.flip < 1.5 ? 1 : 0;
  };

  useFrame((state) => {
    const card = group.current;
    if (!card) return;
    const { t } = story;
    const was = place.current.x;
    const at = placeOf(n, t, place.current);
    const time = story.reduced ? 0 : state.clock.elapsedTime;
    card.visible = at.out > 0.01;
    card.position.set(at.x * lead, at.y + (time ? Math.sin(time * 0.7 + n * 1.1) * 0.018 : 0), at.z);
    card.scale.setScalar(at.size);
    const want = Math.max(-0.12, Math.min(0.12, (was - at.x) * 1.4)) * lead;
    lean.current += (want - lean.current) * 0.12;
    // A piece turns over whole: at each half turn its other face reads the right way up.
    const half = at.flip % 1;
    card.rotation.set(half < 0.5 ? half * Math.PI : (half - 1) * Math.PI, -lean.current * 1.6, lean.current);

    const shown = result();
    if (at.state <= 1) mark.color.copy(tones[0]).lerp(tones[1], at.state);
    else mark.color.copy(tones[1]).lerp(tones[2], at.state - 1);
    if (shown === 1 || shown === 2) mark.color.copy(tones[3]);
    if (name.current) name.current.position.y = 0.095 * span(t, 2.94, 3.06);
    if (code.current) code.current.visible = t > 3.02;
    if (owner.current) owner.current.visible = t > 2.98 && shown < 0;

    const tied = clamp01(ramp(t, 3.02 + n * 0.03, 3.3 + n * 0.03)) * (1 - span(t, 3.86, 3.98));
    line.visible = tied > 0.01;
    if (line.visible) {
      const top = goalAt(t, goal.current).y - 0.6;
      const foot = at.y + TALL / 2 - 0.05;
      const bend = (top - foot) * 0.5;
      const x = at.x * lead;
      thread.lay(
        (k) => x * k * k * (3 - 2 * k),
        (k) => {
          const r = 1 - k;
          return top * r * r * r + 3 * (top - bend) * r * r * k + 3 * (foot + bend) * r * k * k + foot * k * k * k;
        },
        tied,
      );
    }
  });

  return (
    <>
      <mesh geometry={thread.geometry} material={line} position={[0, 0, -0.12]} frustumCulled={false} />
      <group ref={group} visible={false}>
        <mesh geometry={rbox(WIDE, TALL, 0.1, 0.1)} material={mat.board} />
        <mesh geometry={rbox(0.06, 0.34, 0.02)} material={mark} position={[-lead * 0.84, 0, 0.055]} />
        <group ref={name}>
          <Label text={title} size={small ? 0.118 : 0.099} weight={600} align={start} at={[-lead * 0.77, 0, 0.056]} />
        </group>
        <group ref={code}>
          <Label text={`PRM-${n + 1}`} size={0.078} color="soft" align={start} at={[-lead * 0.77, -0.13, 0.056]} />
        </group>
        <group ref={owner}>
          <mesh geometry={rod(0.12, 0.02)} material={mat.frame} position={[lead * 0.76, -0.11, 0.055]} rotation={[Math.PI / 2, 0, 0]} />
          <Label text={OWNERS[n]!} size={0.062} weight={600} align="center" at={[lead * 0.76, -0.112, 0.07]} />
        </group>
        <Chip states={results} now={result} size={0.072} align={end} at={[lead * 0.86, -0.115, 0.06]} />
      </group>
    </>
  );
}

/** One idea's score, as a bar that grows from its card. The two that wait have no card later, so theirs is here. */
function Score({ n, waiting }: { readonly n: number; readonly waiting?: string }) {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const group = useRef<Group>(null);
  const fill = useRef<Mesh>(null);
  const figure = useRef<Group>(null);
  const long = (SCORES[n]! / 100) * 3.5;
  const grown = () => span(story.t, 2.12 + ARRIVED[n]! * 0.018, 2.24 + ARRIVED[n]! * 0.018) * (1 - span(story.t, 2.84, 2.95));
  useFrame(() => {
    if (!group.current) return;
    const { t } = story;
    const k = grown();
    const here = waiting ? span(t, 2.04, 2.24) * (1 - span(t, 2.86, 2.98)) : k;
    group.current.visible = here > 0.01;
    const drop = waiting ? span(t, 2.84, 2.98) * 0.9 : 0;
    group.current.position.set(0, lerp(1.9, rowY(ideaRow(n, t)), waiting ? span(t, 2.04, 2.24) : 1) - drop, ideaLift(n, t));
    if (fill.current) {
      fill.current.scale.x = Math.max(0.001, k);
      fill.current.position.x = lead * (-1 + (long * k) / 2);
    }
    if (figure.current) {
      figure.current.visible = k > 0.05;
      figure.current.position.x = lead * (-1 + long * k + 0.12);
    }
  });
  return (
    <group ref={group} visible={false}>
      {waiting ? (
        <group position={[IDEA_X * lead, 0, -0.02]}>
          <mesh geometry={rbox(WIDE, TALL, 0.1, 0.1)} material={mat.board} />
          <mesh geometry={rbox(0.06, 0.34, 0.02)} material={mat.dim} position={[-lead * 0.84, 0, 0.055]} />
          <Label text={waiting} size={story.narrow ? 0.118 : 0.099} weight={600} align={start} at={[-lead * 0.77, 0, 0.056]} />
        </group>
      ) : null}
      <mesh ref={fill} geometry={rbox(long, 0.26, 0.12, 0.08)} material={waiting ? mat.dim : mat.blue} />
      <group ref={figure}>
        <Count value={() => SCORES[n]! * grown()} size={0.13} align={start} />
      </group>
    </group>
  );
}

/** The board the pieces settle on: three lanes that rise behind them. */
function Board() {
  const lead = story.rtl ? -1 : 1;
  const { screen } = words();
  return (
    <Show from={3.82} to={4.98} at={[0, -0.95, -0.2]}>
      {[screen.states.todo, screen.states.doing, screen.states.done].map((name, i) => (
        <group key={name} position={[(i - 1) * LANE * lead, 0, 0]}>
          <mesh geometry={rbox(LANE - 0.08, 4.5, 0.08, 0.14)} material={mat.lane} />
          <Label text={name} size={story.narrow ? 0.125 : 0.1} weight={600} color="soft" align={story.rtl ? "end" : "start"} at={[-lead * 0.92, 2.0, 0.05]} />
        </group>
      ))}
    </Show>
  );
}

/** All the checks together: how many have passed, and the three that did not. */
function Checks() {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const { scene } = words();
  const pass = useRef<Mesh>(null);
  const fail = useRef<Mesh>(null);
  const long = 5.6;
  const passed = () => CHECKS.reduce((sum, [ok], n) => sum + ok * span(story.t, 5.2 + n * 0.03, 5.36 + n * 0.03), 0) + 3 * span(story.t, 5.64, 5.8);
  useFrame(() => {
    const ok = Math.max(0.001, passed() / ALL);
    const bad = Math.max(0.001, (3 / ALL) * span(story.t, 5.28, 5.4) * (1 - span(story.t, 5.64, 5.8)));
    if (pass.current) {
      pass.current.scale.x = ok;
      pass.current.position.x = (-lead * long * (1 - ok)) / 2;
    }
    if (fail.current) {
      fail.current.visible = bad > 0.002;
      fail.current.scale.x = bad;
      fail.current.position.x = lead * long * (ok - 0.5 + bad / 2);
    }
  });
  return (
    <Show from={5.1} to={5.92} at={[0, -1.95, 0]}>
      <mesh geometry={rbox(6.24, 1.15, 0.1, 0.16)} material={mat.board} />
      <Count value={passed} size={0.24} align={start} at={[-lead * 2.8, 0.2, 0.056]} />
      <Label text={`/ ${ALL} ${scene.checks}`} size={0.12} color="soft" align={start} at={[-lead * 1.98, 0.16, 0.056]} />
      <group position={[0, -0.26, 0.06]}>
        <mesh geometry={rbox(long, 0.14, 0.03)} material={mat.lane} />
        <mesh ref={pass} geometry={rbox(long, 0.14, 0.06)} material={mat.green} />
        <mesh ref={fail} geometry={rbox(long, 0.14, 0.06)} material={mat.red} />
      </group>
    </Show>
  );
}

/** The six pieces, from idea to live, with the scores, the board and the checks they pass through. */
export function Work() {
  const { goal, scene } = words();
  return (
    <>
      {SCORES.map((_, n) => (
        <Score key={n} n={n} waiting={n < PIECES ? undefined : scene.waiting[n - PIECES]} />
      ))}
      <Board />
      <Checks />
      {Array.from({ length: PIECES }, (_, n) => (
        <Piece key={n} n={n} title={goal.work[n]!} />
      ))}
    </>
  );
}
