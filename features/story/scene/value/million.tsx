import type { Mesh } from "three";

import { arc } from "../../logic/easing";
import {
  arrivedAt,
  isMarkedAt,
  mergedAt,
  millionAt,
  type Million as Money,
} from "../../logic/value";
import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { Slab } from "../parts/slab";

interface MillionProps {
  readonly million: Money;
}

/** One million on a pile. If another pile already holds it, it is marked and goes back into that one. */
export function Million({ million }: MillionProps) {
  const { lead } = useSetting();
  const isRepeated = million.twin !== undefined;
  const block = useAct<Mesh>((mesh, t) => {
    const { x, y, turn } = millionAt(million, t);
    const merged = mergedAt(million, t);
    const size = arrivedAt(million, t) * (1 - merged * 0.3);
    mesh.visible = size > 0.01 && merged < 0.98;
    mesh.position.set(x * lead, y, arc(merged) * 1.1);
    mesh.rotation.y = turn * lead;
    mesh.scale.setScalar(Math.max(0.001, size));
    if (isRepeated) mesh.material = solid(isMarkedAt(t) ? "amber" : "blue");
  });
  return (
    <Slab
      ref={block}
      size={[1.5, 0.43, 0.8]}
      round={0.1}
      tone={million.isNew === true ? "green" : "blue"}
    />
  );
}
