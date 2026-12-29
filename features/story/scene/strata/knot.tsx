import type { Mesh } from "three";

import { span } from "../../logic/easing";
import { flat } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { useRibbon } from "../kit/use-ribbon";

function knotX(k: number, t: number): number {
  return Math.sin(k * 17 + t * 0.7) * 2.5 + Math.sin(k * 31) * 0.7;
}

function knotY(k: number, t: number): number {
  return 2.2 - k * 4.2 + Math.sin(k * 23 + t * 0.5) * 1.1;
}

/** The tangle between the files before Catalyst. It is grey, belongs to nothing, and is gone once they are in order. */
export function Knot() {
  const { isNarrow } = useSetting();
  const line = useRibbon(180, 0.036);
  const mesh = useAct<Mesh>((item, t) => {
    const left = 1 - span(t, 0.7, 1.05);
    item.visible = !isNarrow && left > 0.01;
    if (item.visible) line.lay({ x: (k) => knotX(k, t), y: (k) => knotY(k, t), to: left });
  });
  return (
    <mesh
      ref={mesh}
      geometry={line.geometry}
      material={flat("dim")}
      position={[0, 0, -0.3]}
      frustumCulled={false}
    />
  );
}
