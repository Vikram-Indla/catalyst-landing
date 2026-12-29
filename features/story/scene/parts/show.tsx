import type { ReactNode } from "react";
import type { Group } from "three";

import { during } from "../../logic/easing";
import { unfold, useAct } from "../kit/use-act";
import type { Point } from "./slab";

interface ShowProps {
  readonly from: number;
  readonly to: number;
  readonly at?: Point | undefined;
  readonly children: ReactNode;
}

/** Brings a part of the scene in at one moment of the story and takes it away at another. */
export function Show({ from, to, at = [0, 0, 0], children }: ShowProps) {
  const part = useAct<Group>((group, t) => {
    const k = during(t, from, to);
    group.scale.setX(0.9 + k * 0.1);
    unfold(group, k);
  });
  return (
    <group ref={part} position={at} visible={false}>
      {children}
    </group>
  );
}
