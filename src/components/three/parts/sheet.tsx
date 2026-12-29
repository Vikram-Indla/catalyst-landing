import type { ThreeElements } from "@react-three/fiber";

import { mat, rbox } from "../kit";

type SheetProps = ThreeElements["group"] & {
  readonly w?: number;
  readonly h?: number;
  readonly lines?: number;
};

/** A document: a sheet of paper with a heading rule and lines of text, drawn as solids. */
export function Sheet({ w = 0.9, h = 1.2, lines = 4, ...group }: SheetProps) {
  const inner = w * 0.74;
  const top = h / 2 - h * 0.16;
  const step = (h * 0.5) / Math.max(lines, 1);
  return (
    <group {...group}>
      <mesh geometry={rbox(w, h, 0.03, 0.012)} material={mat.paper} />
      <mesh
        geometry={rbox(inner * 0.5, h * 0.05, 0.012, 0.004)}
        material={mat.blue}
        position={[-inner * 0.25, top, 0.018]}
      />
      {Array.from({ length: lines }, (_, i) => (
        <mesh
          key={i}
          geometry={rbox(inner * (i === lines - 1 ? 0.6 : 1), h * 0.022, 0.01, 0.003)}
          material={mat.ink}
          position={[i === lines - 1 ? -inner * 0.2 : 0, top - h * 0.14 - i * step, 0.018]}
        />
      ))}
    </group>
  );
}
