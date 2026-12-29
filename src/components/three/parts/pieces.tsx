import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, type Group, type MeshStandardMaterial } from "three";

import { anim, lerp, part, smooth, STATION, story } from "@/story/story";

import { lead } from "../graph";
import { CHART_SHADE, mat, rbox, tone } from "../kit";
import { Label, type LabelProps } from "../label";

type Vec = readonly [number, number, number];
type MatName = keyof typeof mat;

interface Detail {
  readonly size: Vec;
  readonly at: Vec;
  readonly mat: MatName;
  /** This detail takes the piece's changing colour. */
  readonly tinted?: boolean;
}

/** One solid of a module's scene may carry text: a title, a value, a code. */
export type Caption = Omit<LabelProps, "at"> & {
  readonly at: Vec;
  /** Not true yet when the story starts: it shows from this point of the beat, 0..1. */
  readonly after?: number;
};

/** One solid of a module's scene: where it ends up, and what it looks like. */
export interface Piece {
  readonly size: Vec;
  readonly to: Vec;
  readonly turn?: Vec;
  readonly mat?: MatName;
  /** When in the beat it starts to move, 0..0.6. */
  readonly at?: number;
  /** Stays where it is: the table the rest lands on. */
  readonly fixed?: boolean;
  /** The colour its tinted details settle to as the story resolves. */
  readonly settle?: number;
  readonly details?: readonly Detail[];
  readonly captions?: readonly Caption[];
}

/**
 * How a scene tells its story. Each module moves in its own way:
 * deal: cards are dealt out from one pile; grow: bars lengthen along time; flip: tiles turn over to show a result;
 * calm: alarms already in place stop shaking and clear; slide: rows arrive one by one from the side.
 */
export type Motion = "deal" | "grow" | "flip" | "calm" | "slide";

interface PiecesProps {
  readonly beat: number;
  readonly motion: Motion;
  /** Where the pile stands, for "deal". */
  readonly origin?: Vec;
  readonly pieces: readonly Piece[];
  readonly turn?: Vec;
}

const alarm = new Color(tone.red);

const blank = new Color(0x4b4d51);

const flip = ([x, y, z]: Vec): Vec => [-x, y, z];

/** The same solid for a reader of Arabic: everything on it, and its place, from the right. */
const mirrored = (piece: Piece): Piece => ({
  ...piece,
  to: flip(piece.to),
  details: piece.details?.map((detail) => ({ ...detail, at: flip(detail.at) })),
  captions: piece.captions?.map((caption) => ({
    ...caption,
    at: flip(caption.at),
    align: caption.align === "center" ? "center" : caption.align === "end" ? "start" : "end",
  })),
});

/**
 * A module's scene, built from simple solids and told through one kind of motion. The pieces carry a colour that
 * settles as the story resolves: blue for planned, green for done, amber and red where attention is still needed.
 */
export function Pieces({ beat, motion, pieces: drawn, turn = [0, 0, 0], origin = [0, 0, 0] }: PiecesProps) {
  const pieces = useMemo(() => (story.rtl ? drawn.map(mirrored) : drawn), [drawn]);
  const groups = useRef<(Group | null)[]>([]);
  const late = useRef(new Map<string, { group: Group; after: number }>());
  const tints = useMemo(
    () =>
      pieces.map((piece) =>
        piece.settle === undefined
          ? null
          : { material: mat.tint.clone() as MeshStandardMaterial, settle: new Color(piece.settle) },
      ),
    [pieces],
  );
  useEffect(() => () => tints.forEach((tint) => tint?.material.dispose()), [tints]);

  useFrame((state) => {
    const a = anim(beat);
    const time = story.reduced ? 0 : state.clock.elapsedTime;
    late.current.forEach(({ group, after }) => (group.visible = a >= after));
    let moving = 0;
    pieces.forEach((piece, i) => {
      const group = groups.current[i];
      if (!group || piece.fixed) return;
      const n = moving++;
      const start = piece.at ?? 0.06 + (n % 8) * 0.07;
      const k = smooth(part(a, start, start + 0.34));
      const [x, y, z] = piece.to;
      const [rx, ry, rz] = piece.turn ?? [0, 0, 0];
      let colour = part(k, 0.7, 1);
      let glow = 0.12 + colour * 0.18;
      let from = blank;
      if (motion === "deal") {
        group.position.set(lerp(lead(origin[0]), x, k), lerp(origin[1] + n * 0.05, y, k) + Math.sin(k * Math.PI) * 0.7, lerp(origin[2], z, k));
        group.rotation.set(rx, ry + (1 - k) * (n % 2 ? 0.2 : -0.2), rz + Math.sin(k * Math.PI) * -0.25);
      } else if (motion === "grow") {
        const shown = Math.max(0.001, k);
        group.scale.set(shown, 1, 1);
        group.position.set(x - lead(piece.size[0] / 2) * (1 - shown), y, z);
        group.rotation.set(rx, ry, rz);
      } else if (motion === "flip") {
        group.position.set(x, y, z + Math.sin(k * Math.PI) * 0.5);
        group.rotation.set(rx, ry + (1 - k) * Math.PI, rz);
        colour = part(k, 0.5, 0.8);
        glow = 0.12 + colour * 0.18;
      } else if (motion === "calm") {
        const unrest = (1 - k) * (time ? 1 : 0);
        group.position.set(x + Math.sin(time * 31 + n * 2) * 0.03 * unrest, y, z + unrest * 0.12);
        group.rotation.set(rx, ry, rz + Math.sin(time * 23 + n) * 0.012 * unrest);
        from = alarm;
        colour = k;
        glow = lerp(0.5 + Math.sin(time * 6 + n) * 0.35 * (time ? 1 : 0), 0.3, k);
      } else {
        group.position.set(x + (1 - k) * 7, y, z + (1 - k) * 1.5);
        group.rotation.set(rx, ry - (1 - k) * 0.9, rz);
        colour = smooth(part(a, start + 0.3, start + 0.42));
        glow = 0.12 + colour * 0.18;
      }
      const tint = tints[i];
      if (!tint) return;
      tint.material.color.copy(from).lerp(tint.settle, colour);
      tint.material.emissive.copy(tint.material.color);
      tint.material.color.multiplyScalar(CHART_SHADE);
      tint.material.emissiveIntensity = glow * 0.4;
    });
  });

  const station = STATION[beat]!;
  return (
    <group position={[station[0], station[1], station[2]]} rotation={[turn[0], turn[1], turn[2]]}>
      {pieces.map((piece, i) => (
        <group
          key={i}
          ref={(g) => void (groups.current[i] = g)}
          position={piece.fixed ? [piece.to[0], piece.to[1], piece.to[2]] : undefined}
          rotation={piece.fixed && piece.turn ? [piece.turn[0], piece.turn[1], piece.turn[2]] : undefined}
        >
          <mesh
            geometry={rbox(piece.size[0], piece.size[1], piece.size[2], 0.04)}
            material={mat[piece.mat ?? "tile"]}
          />
          {piece.details?.map((detail, n) => (
            <mesh
              key={n}
              geometry={rbox(detail.size[0], detail.size[1], detail.size[2], 0.015)}
              material={detail.tinted && tints[i] ? tints[i].material : mat[detail.mat]}
              position={[detail.at[0], detail.at[1], detail.at[2]]}
            />
          ))}
          {piece.captions?.map(({ after, ...caption }, n) =>
            after === undefined ? (
              <Label key={n} {...caption} />
            ) : (
              <group key={n} ref={(g) => void (g ? late.current.set(`${i}.${n}`, { group: g, after }) : late.current.delete(`${i}.${n}`))}>
                <Label {...caption} />
              </group>
            ),
          )}
        </group>
      ))}
    </group>
  );
}
