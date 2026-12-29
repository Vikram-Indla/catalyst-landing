import type { Mesh } from "three";

import { clamp01, ramp, span } from "../../logic/easing";
import { goalAt } from "../../logic/measures";
import { newPlace, placeOf } from "../../logic/pieces";
import { flat } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { useRibbon } from "../kit/use-ribbon";

interface ThreadProps {
  readonly n: number;
}

/** The line that ties a piece of work to the goal it serves. */
export function Thread({ n }: ThreadProps) {
  const { lead, isNarrow } = useSetting();
  const line = useRibbon(28, 0.034);
  const mesh = useAct<Mesh>((item, t) => {
    const tied = ramp(t, 3.02 + n * 0.03, 3.3 + n * 0.03) * (1 - span(t, 3.86, 3.98));
    item.visible = tied > 0.01;
    if (!item.visible) return;
    const at = placeOf(n, t, newPlace());
    const top = goalAt(t, isNarrow).y - 0.6;
    const foot = at.y + 0.23;
    const middle = (top + foot) / 2;
    line.lay({
      x: (k) => at.x * lead * k * k * (3 - 2 * k),
      y: (k) => {
        const r = 1 - k;
        return top * r ** 3 + 3 * middle * r * k + foot * k ** 3;
      },
      to: clamp01(tied),
    });
  });
  return (
    <mesh
      ref={mesh}
      geometry={line.geometry}
      material={flat("sky")}
      position={[0, 0, -0.12]}
      frustumCulled={false}
    />
  );
}
