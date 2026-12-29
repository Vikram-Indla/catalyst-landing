import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, type Group, type Mesh, type MeshStandardMaterial } from "three";

import { anim, lerp, part, smooth, STATION, story } from "@/story/story";

import { mat, rbox, rod, tone } from "../kit";
import { Label } from "../label";
import { Sheet } from "./sheet";

const GATES = [-1.7, 0, 1.7];
const START = -3.3;
const END = 3.1;
const waiting = new Color(tone.dim);
const passed = new Color(tone.green);

/** Beat 5, Release: a change heads for go-live through three sign-off gates; each lights as it clears. */
export function Approval() {
  const sheet = useRef<Group>(null);
  const stamps = useRef<(Mesh | null)[]>([]);
  const proofs = useRef<(Group | null)[]>([]);
  const seal = useRef<Group>(null);
  const gates = useMemo(() => GATES.map(() => mat.dim.clone() as MeshStandardMaterial), []);

  useFrame((state) => {
    const a = anim(4);
    const x = lerp(START, END, smooth(part(a, 0.06, 0.88)));
    const e = story.reduced ? 0 : state.clock.elapsedTime;
    if (sheet.current) {
      sheet.current.position.set(x, 0.1 + Math.sin(e * 0.9) * 0.03, 0);
      sheet.current.rotation.y = 0.32 - part(a, 0.8, 1) * 0.32;
    }
    GATES.forEach((gx, i) => {
      const cleared = smooth(part(x, gx - 0.1, gx + 0.35));
      const material = gates[i]!;
      material.color.copy(waiting).lerp(passed, cleared);
      material.emissive.copy(material.color);
      material.emissiveIntensity = 0.15 + cleared * 0.2;
      const proof = proofs.current[i];
      if (proof) proof.visible = cleared > 0.6;
      const stamp = stamps.current[i];
      if (stamp) stamp.scale.setScalar(Math.max(0.001, cleared));
    });
    if (seal.current) seal.current.scale.setScalar(Math.max(0.001, smooth(part(a, 0.86, 1))));
  });

  return (
    <group position={[STATION[4]![0] + 0.3, STATION[4]![1], STATION[4]![2]]} rotation={[0, 0.42, 0]} scale={0.88}>
      <mesh geometry={rbox(7.6, 0.08, 1.3, 0.04)} material={mat.glass} position={[0, -1.02, 0]} />
      <mesh geometry={rbox(7.2, 0.02, 0.05, 0.01)} material={mat.thread} position={[0, -0.97, 0]} />
      {GATES.map((x, i) => (
        <group key={x} position={[x, 0, 0]}>
          {[-0.62, 0.62].map((z) => (
            <mesh key={z} geometry={rbox(0.1, 2.1, 0.1, 0.03)} material={gates[i]!} position={[0, 0.05, z]} />
          ))}
          <mesh geometry={rbox(0.1, 0.1, 1.34, 0.03)} material={gates[i]!} position={[0, 1.1, 0]} />
          <group position={[0, 1.38, 0]} rotation={[0, -0.42, 0]}>
            <Label text={["gateQa", "gateSecurity", "gateBusiness"][i]!} size={0.14} weight={600} align="center" at={[0, 0.24, 0]} />
            <group ref={(g) => void (proofs.current[i] = g)}>
              <Label text={["checks", "findings", "signed"][i]!} size={0.092} color="#4bce97" align="center" />
            </group>
          </group>
          <mesh geometry={rbox(0.16, 0.05, 1.5, 0.02)} material={mat.frame} position={[0, -0.97, 0]} />
        </group>
      ))}
      <group ref={sheet}>
        <Sheet w={0.86} h={1.16} />
        {[0, 1, 2].map((i) => (
          <mesh
            key={i}
            ref={(m) => void (stamps.current[i] = m)}
            geometry={rod(0.055, 0.02)}
            material={mat.green}
            position={[-0.26 + i * 0.16, -0.44, 0.022]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        ))}
      </group>
      <group ref={seal} position={[END + 0.02, 0.1, -0.2]}>
        <mesh geometry={rbox(1.2, 1.5, 0.08, 0.06)} material={mat.frame} />
        <mesh geometry={rod(0.2, 0.05)} material={mat.green} position={[0.36, 0.52, 0.2]} rotation={[Math.PI / 2, 0, 0]} />
      </group>
    </group>
  );
}
