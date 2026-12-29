import type { Mesh } from "three";

import type { Tone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import type { Size } from "../kit/solid";
import { useAct } from "../kit/use-act";
import { type Point, Slab } from "./slab";

interface FillProps {
  readonly size: Size;
  readonly tone: Tone;
  readonly share: (t: number) => number;
  readonly from?: ((t: number) => number) | undefined;
  readonly at?: Point | undefined;
}

const fromTheStart = () => 0;

/** A bar that fills with the story from where the page starts to read: `share` of its length, from the share `from`. */
export function Fill({ size, tone, share, from = fromTheStart, at = [0, 0, 0] }: FillProps) {
  const { lead } = useSetting();
  const [long] = size;
  const [x] = at;
  const bar = useAct<Mesh>((mesh, t) => {
    const part = Math.min(1, share(t));
    mesh.visible = part > 0.001;
    mesh.scale.setX(Math.max(0.001, part));
    mesh.position.setX(x + lead * long * (from(t) + part / 2 - 0.5));
  });
  return <Slab ref={bar} size={size} tone={tone} at={at} />;
}
