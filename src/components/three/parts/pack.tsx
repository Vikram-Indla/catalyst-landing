import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, type Group, type MeshStandardMaterial } from "three";

import { anim, lerp, part, smooth, STATION } from "@/story/story";

import { mat, rbox, rod, tone } from "../kit";
import { Label } from "../label";
import { Sheet } from "./sheet";

const COUNT = 7;
const FLAT = -Math.PI / 2;

/** Where each loose sheet starts: spread around the folder at different heights and turns. */
const LOOSE = Array.from({ length: COUNT }, (_, i) => {
  const turn = (i / COUNT) * Math.PI * 2 + 0.6;
  const reach = 3 + (i % 3) * 0.7;
  return {
    x: Math.cos(turn) * reach,
    y: 0.9 + ((i * 37) % 5) * 0.42,
    z: Math.sin(turn) * reach * 0.7,
    rx: FLAT + 0.9 - (i % 4) * 0.5,
    ry: turn,
    rz: (i % 2 ? 1 : -1) * 0.6,
  };
});
const open = new Color(tone.dim);
const closed = new Color(tone.green);

/** Beat 9, Folio: it starts from one question; the pages that answer it come in from all around and bind into one book. */
export function Pack() {
  const sheets = useRef<(Group | null)[]>([]);
  const cover = useRef<Group>(null);
  const clasp = useMemo(() => mat.dim.clone() as MeshStandardMaterial, []);

  useFrame(() => {
    const a = anim(8);
    LOOSE.forEach((from, i) => {
      const sheet = sheets.current[i];
      if (!sheet) return;
      const k = smooth(part(a, 0.04 + i * 0.075, 0.34 + i * 0.075));
      sheet.position.set(lerp(from.x, 0, k), lerp(from.y, -0.5 + i * 0.034, k) + Math.sin(k * Math.PI) * 0.5, lerp(from.z, 0, k));
      sheet.rotation.set(lerp(from.rx, FLAT, k), lerp(from.ry, 0, k), lerp(from.rz, (i - 3) * 0.03, k));
    });
    const shut = smooth(part(a, 0.74, 0.93));
    if (cover.current) cover.current.rotation.z = lerp(2.05, 0, shut);
    const locked = part(a, 0.93, 1);
    clasp.color.copy(open).lerp(closed, locked);
    clasp.emissive.copy(clasp.color);
    clasp.emissiveIntensity = 0.1 + locked * 0.8;
  });

  return (
    <group position={[STATION[8]![0], STATION[8]![1], STATION[8]![2]]} rotation={[0, -0.32, 0]}>
      <mesh geometry={rbox(2.5, 0.1, 3.1, 0.05)} material={mat.frame} position={[0, -0.6, 0]} />
      {LOOSE.map((_, i) => (
        <Sheet key={i} ref={(g: Group | null) => void (sheets.current[i] = g)} w={2} h={2.7} lines={6} />
      ))}
      <group ref={cover} position={[-1.25, -0.2, 0]}>
        <group position={[1.25, 0, 0]}>
          <mesh geometry={rbox(2.5, 0.09, 3.1, 0.045)} material={mat.glass} />
          <Label text="bookTitle" size={0.155} weight={650} flat align="center" at={[0, 0.052, -0.85]} />
          <Label text="bookMeta" size={0.115} color="#e6e7ea" flat align="center" at={[0, 0.052, -0.45]} />
          <mesh geometry={rod(0.26, 0.03)} material={mat.metal} position={[0.62, 0.05, 0.86]} />
          <mesh geometry={rbox(0.16, 0.12, 0.5, 0.03)} material={clasp} position={[1.22, -0.02, 0]} />
        </group>
      </group>
    </group>
  );
}
