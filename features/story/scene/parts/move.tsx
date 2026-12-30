import type { ReactNode } from "react";
import type { Group } from "three";

import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";

/** Where something is, how large, and how it is turned. `x` runs the way the page reads. */
export interface Pose {
  readonly x?: number;
  readonly y?: number;
  readonly z?: number;
  readonly size?: number;
  readonly tilt?: number;
  readonly turn?: number;
}

interface MoveProps {
  readonly pose: (t: number, seconds: number) => Pose;
  readonly children: ReactNode;
}

/** Carries its parts through the story: `pose` says where they are at a moment. At no size they are gone. */
export function Move({ pose, children }: MoveProps) {
  const { lead } = useSetting();
  const carried = useAct<Group>((group, t, seconds) => {
    const { x = 0, y = 0, z = 0, size = 1, tilt = 0, turn = 0 } = pose(t, seconds);
    group.visible = size > 0.01;
    group.position.set(lead * x, y, z);
    group.rotation.set(0, lead * turn, lead * tilt);
    group.scale.setScalar(Math.max(0.001, size));
  });
  return (
    <group ref={carried} visible={false}>
      {children}
    </group>
  );
}
