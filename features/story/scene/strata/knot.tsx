import type { Mesh } from "three";

import { lerp, span } from "../../logic/easing";
import { goalAt } from "../../logic/measures";
import { flat } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { useRibbon } from "../kit/use-ribbon";

const above = 20;
const hang = 0.22;

function knotX(k: number, t: number): number {
  const inside = Math.max(0, k - hang) / (1 - hang);
  const swing = Math.sin(inside * 17 + t * 0.7) * 2.5 + Math.sin(inside * 31) * 0.7;
  return Math.min(1, inside * 4) * swing;
}

function knotY(k: number, t: number): number {
  if (k < hang) return lerp(above, 2.6, k / hang);
  const inside = (k - hang) / (1 - hang);
  return 2.6 - inside * 4.6 + Math.sin(inside * 23 + t * 0.5) * 1.1 * Math.min(1, inside * 4);
}

/** The line from the first screen: a knot among the messy cards, which pulls straight as they find their places. */
export function Knot() {
  const { isNarrow } = useSetting();
  const line = useRibbon(220, 0.036);
  const mesh = useAct<Mesh>((item, t) => {
    item.visible = !isNarrow;
    const tight = span(t, 0.8, 1.3);
    const end = lerp(2.7, goalAt(t, isNarrow).y + 0.6, span(t, 1.8, 2.06));
    line.lay({
      x: (k) => (1 - tight) * knotX(k, t),
      y: (k) => lerp(knotY(k, t), lerp(above, end, k), tight),
    });
  });
  return (
    <mesh
      ref={mesh}
      geometry={line.geometry}
      material={flat("sky")}
      position={[0, 0, -0.3]}
      frustumCulled={false}
    />
  );
}
