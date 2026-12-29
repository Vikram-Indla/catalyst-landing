import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { DoubleSide, ExtrudeGeometry, type Group, type Mesh, MeshBasicMaterial, Shape } from "three";

import { deckX, GATE_AT, lerp, ramp, span, story } from "@/story/story";

import { Chip } from "./chip";
import { Count } from "./count";
import { mat, rbox, tone } from "./kit";
import { Label } from "./label";
import { Ribbon } from "./ribbon";
import { Show } from "./show";
import { words } from "./words";

const GATE = 2.16;
/** A barrier reaches from its card down to the track. */
const POLE = 2.5;

function Gate({ i, name }: { readonly i: number; readonly name: string }) {
  const { scene } = words();
  const group = useRef<Group>(null);
  const pole = useRef<Mesh>(null);
  const states = useMemo(() => [{ text: scene.status.wait, tone: "idle" }, { text: scene.status.yes, tone: "good" }] as const, [scene]);
  const passed = () => span(story.t, GATE_AT[i]!, GATE_AT[i]! + 0.1);
  useFrame(() => {
    const k = passed();
    if (group.current) group.current.position.y = 0.45 + Math.sin(k * Math.PI) * 0.12;
    // The barrier under each name lifts when that person says yes.
    if (pole.current) {
      pole.current.visible = k < 0.97;
      pole.current.scale.y = Math.max(0.02, 1 - k);
      pole.current.position.y = 0.2 - (POLE * (1 - k)) / 2;
    }
  });
  return (
    <>
      <mesh ref={pole} geometry={rbox(0.09, POLE, 0.09)} material={mat.mute} />
      <group ref={group}>
        <mesh geometry={rbox(1.9, 1.05, 0.12, 0.14)} material={mat.board} />
        <Label text={name} size={0.135} weight={600} align="center" at={[0, 0.2, 0.066]} />
        <Chip states={states} now={() => (passed() > 0.5 ? 1 : 0)} size={0.1} at={[0, -0.2, 0.07]} />
      </group>
    </>
  );
}

/** Release: the six pieces, bundled, wait at three sign-offs and go live past the last. */
export function Release() {
  const lead = story.rtl ? -1 : 1;
  const { scene } = words();
  const done = useRef<Mesh>(null);
  const tag = useRef<Group>(null);
  const long = 6.4;
  const states = useMemo(() => [{ text: scene.release, tone: "info" }, { text: scene.status.live, tone: "good" }] as const, [scene]);
  useFrame(() => {
    const k = Math.max(0.001, span(story.t, 6.3, 6.84));
    if (done.current) {
      done.current.scale.x = k;
      done.current.position.x = (-lead * long * (1 - k)) / 2;
    }
    if (tag.current) tag.current.position.x = lead * (deckX(story.t) + 0.12);
  });
  return (
    <Show from={6.04} to={6.92}>
      {scene.gates.map((name, i) => (
        <group key={name} position={[lead * (i - 1) * GATE, 0, -0.35]}>
          <Gate i={i} name={name} />
        </group>
      ))}
      <group position={[0, -2.35, 0]}>
        <mesh geometry={rbox(long, 0.12, 0.5)} material={mat.lane} />
        <mesh ref={done} geometry={rbox(long, 0.13, 0.12)} material={mat.green} position={[0, 0.02, 0.2]} />
      </group>
      <group ref={tag} position={[0, -2.75, 0.4]}>
        <Chip states={states} now={() => (story.t > 6.82 ? 1 : 0)} size={0.12} />
      </group>
    </Show>
  );
}

const LONG = 5.5;
/** Payment time in seconds along the evening: steady, then the slowdown, then steady again. */
const seconds = (k: number): number => {
  const up = ramp(k, 0.4, 0.58);
  const down = ramp(k, 0.72, 0.86);
  const hump = up * up * (3 - 2 * up) * (1 - down * down * (3 - 2 * down));
  return 0.8 + Math.sin(k * 60) * 0.07 + hump * (7.1 + Math.sin(k * 90) * 0.35);
};

/** Incident: it opens as a warning minutes after going live, and the clock runs until the line is flat again. */
export function Incident() {
  const lead = story.rtl ? -1 : 1;
  const start = story.rtl ? "end" : "start";
  const end = story.rtl ? "start" : "end";
  const { scene } = words();
  const calm = useMemo(() => new Ribbon(200, 0.05), []);
  const hot = useMemo(() => new Ribbon(120, 0.055), []);
  const inks = useMemo(() => [new MeshBasicMaterial({ color: tone.blue, side: DoubleSide }), new MeshBasicMaterial({ color: tone.red, side: DoubleSide }), new MeshBasicMaterial({ color: 0x292a2e })] as const, []);
  const sign = useMemo(() => {
    const face = new Shape();
    face.moveTo(0, 0.52).lineTo(0.56, -0.42).lineTo(-0.56, -0.42).closePath();
    return new ExtrudeGeometry(face, { depth: 0.08, bevelEnabled: true, bevelSize: 0.14, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 8 });
  }, []);
  const warning = useRef<Group>(null);
  const hotLine = useRef<Mesh>(null);
  const clock = useRef<Mesh>(null);
  useEffect(
    () => () => {
      [calm.geometry, hot.geometry, sign, ...inks].forEach((made) => made.dispose());
    },
    [calm, hot, sign, inks],
  );
  const drawn = () => lerp(0.3, 1, ramp(story.t, 6.98, 7.78));
  const left = () => lerp(60, 22, ramp(story.t, 7.3, 7.7));
  useFrame((state) => {
    const to = drawn();
    const x = (k: number) => lead * (k - 0.5) * LONG;
    const y = (k: number) => seconds(k) * 0.155;
    calm.lay(x, y, to);
    if (hotLine.current) hotLine.current.visible = to > 0.42;
    if (to > 0.42) hot.lay(x, y, Math.min(to, 0.84), 0.42);
    if (warning.current) {
      // The sign lands with the first bad reading, and leaves when the fix holds.
      const k = span(story.t, 7.1, 7.24) * (1 - span(story.t, 7.6, 7.72));
      const time = story.reduced ? 0 : state.clock.elapsedTime;
      warning.current.visible = k > 0.01;
      warning.current.scale.setScalar(Math.max(0.001, k * (0.86 + (time ? Math.sin(time * 5) * 0.025 : 0))));
      warning.current.rotation.y = (1 - k) * 2.4 * lead;
    }
    if (clock.current) {
      const part = left() / 60;
      clock.current.scale.x = part;
      clock.current.position.x = (-lead * 5.6 * (1 - part)) / 2;
    }
  });
  return (
    <Show from={6.98} to={7.88} at={[0, 0.05, 0]}>
      <mesh geometry={rbox(6.24, 2.75, 0.1, 0.18)} material={mat.board} />
      <Label text={scene.response} size={0.115} weight={600} align={start} at={[-lead * 2.8, 1.08, 0.056]} />
      <Count value={() => seconds(drawn()) * 10} tenths size={0.24} align={end} at={[lead * 2.8, 1.02, 0.056]} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={rbox(5.6, 0.012, 0.01)} material={mat.frame} position={[0, -1.05 + i * 0.62, 0.055]} />
      ))}
      <group position={[0, -1.05, 0.07]}>
        <mesh geometry={calm.geometry} material={inks[0]} frustumCulled={false} />
        <mesh ref={hotLine} geometry={hot.geometry} material={inks[1]} position={[0, 0, 0.01]} frustumCulled={false} />
      </group>
      <group ref={warning} position={[-lead * 1.35, 0.22, 0.5]}>
        <mesh geometry={sign} material={mat.amber} />
        <mesh geometry={rbox(0.12, 0.42, 0.05)} material={inks[2]} position={[0, 0.02, 0.16]} />
        <mesh geometry={rbox(0.12, 0.12, 0.05)} material={inks[2]} position={[0, -0.33, 0.16]} />
      </group>
      <group position={[0, -2.95, 0]}>
        <Count value={left} size={0.2} align={start} at={[-lead * 2.8, 0.26, 0.06]} />
        <Label text={scene.clock} size={0.115} color="soft" align={start} at={[-lead * 2.3, 0.23, 0.06]} />
        <mesh geometry={rbox(5.6, 0.14, 0.04)} material={mat.lane} />
        <mesh ref={clock} geometry={rbox(5.6, 0.14, 0.08)} material={mat.amber} />
      </group>
    </Show>
  );
}
