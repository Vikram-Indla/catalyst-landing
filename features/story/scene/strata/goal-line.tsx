import type { Mesh } from "three";

import { lerp, span } from "../../logic/easing";
import { goalAt, measureSpot } from "../../logic/measures";
import { flat } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { useRibbon } from "../kit/use-ribbon";

const above = 20;

/** The blue line. It comes down with Catalyst, meets the page it makes of the nine files, and then holds the goal. */
export function GoalLine() {
  const { isNarrow } = useSetting();
  const line = useRibbon(1, 0.036);
  const mesh = useAct<Mesh>((item, t) => {
    const down = span(t, 0.6, 1.15);
    item.visible = !isNarrow && down > 0.01;
    if (!item.visible) return;
    const page = measureSpot(1, false).y + 0.4;
    const foot = lerp(page, goalAt(t, false).y + 0.3, span(t, 1.8, 2.06));
    line.lay({ x: () => 0, y: (k) => lerp(above, lerp(above, foot, down), k) });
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
