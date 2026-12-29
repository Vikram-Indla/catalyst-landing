import type { Ref } from "react";
import type { Material, Mesh } from "three";

import { solid, type Tone } from "../kit/palette";
import { type Size, solidOf } from "../kit/solid";

/** A point of the scene. */
export type Point = readonly [number, number, number];

interface SlabProps {
  readonly ref?: Ref<Mesh> | undefined;
  readonly size: Size;
  readonly round?: number | undefined;
  readonly tone?: Tone | undefined;
  readonly material?: Material | undefined;
  readonly at?: Point | undefined;
}

/** A solid with round corners in one of the scene's colours, or in a material of its own. */
export function Slab({ ref, size, round, tone = "board", material, at = [0, 0, 0] }: SlabProps) {
  return (
    <mesh
      ref={ref ?? null}
      geometry={solidOf(size, round)}
      material={material ?? solid(tone)}
      position={at}
    />
  );
}
