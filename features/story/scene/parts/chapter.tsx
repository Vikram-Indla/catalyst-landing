import type { ReactNode } from "react";
import type { Group } from "three";

import { span } from "../../logic/easing";
import { useAct } from "../kit/use-act";

interface ChapterProps {
  readonly from: number;
  readonly to: number;
  readonly children: ReactNode;
}

/** Everything one chapter puts on the stage. Its parts come in on their own; together they sink back when it ends. */
export function Chapter({ from, to, children }: ChapterProps) {
  const stage = useAct<Group>((group, t) => {
    const gone = span(t, to, to + 0.2);
    group.visible = t > from && gone < 0.98;
    group.position.set(0, -gone * 1.6, -gone * 2);
    group.rotation.x = -gone * 0.7;
    group.scale.setScalar(Math.max(0.001, 1 - gone));
  });
  return (
    <group ref={stage} visible={false}>
      {children}
    </group>
  );
}
