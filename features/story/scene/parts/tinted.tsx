import type { Mesh } from "three";

import { solid, type Tone } from "../kit/palette";
import type { Size } from "../kit/solid";
import { useAct } from "../kit/use-act";
import { type Point, Slab } from "./slab";

interface TintedProps {
  readonly size: Size;
  readonly round?: number | undefined;
  readonly at?: Point | undefined;
  readonly tone: (t: number) => Tone;
}

/** A solid that changes its colour as the story moves on. */
export function Tinted({ size, round, at, tone }: TintedProps) {
  const body = useAct<Mesh>((mesh, t) => {
    mesh.material = solid(tone(t));
  });
  return <Slab ref={body} size={size} round={round} at={at} />;
}
