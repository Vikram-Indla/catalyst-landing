import type { Mesh } from "three";

import { flat, type Tone } from "../kit/palette";
import type { Ribbon } from "../kit/ribbon";
import { useAct } from "../kit/use-act";
import { useRibbon } from "../kit/use-ribbon";

interface LineProps {
  readonly steps?: number | undefined;
  readonly thick?: number | undefined;
  readonly z?: number | undefined;
  readonly tone: Tone | ((t: number) => Tone);
  readonly drawn: (t: number) => number;
  readonly lay: (ribbon: Ribbon, t: number, drawn: number) => void;
}

/** A line of the scene that draws itself: `drawn` says how much of it is there, and `lay` where it runs. */
export function Line({ steps = 40, thick = 0.036, z = -0.06, tone, drawn, lay }: LineProps) {
  const ribbon = useRibbon(steps, thick);
  const mesh = useAct<Mesh>((item, t) => {
    const share = drawn(t);
    item.visible = share > 0.01;
    if (!item.visible) return;
    item.material = flat(typeof tone === "string" ? tone : tone(t));
    lay(ribbon, t, share);
  });
  return <mesh ref={mesh} geometry={ribbon.geometry} position={[0, 0, z]} frustumCulled={false} />;
}
