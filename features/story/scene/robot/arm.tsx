import { type ReactNode, useRef } from "react";
import { CapsuleGeometry, type Group, SphereGeometry } from "three";

import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";

interface ArmProps {
  readonly side: 1 | -1;
  readonly raised: (t: number, seconds: number) => number;
  readonly children?: ReactNode | undefined;
}

const newArm = () => new CapsuleGeometry(0.06, 0.2, 6, 16);
const newHand = () => new SphereGeometry(0.095, 22, 18);

/** One of the robot's arms; `raised` is 0 when it hangs and 1 straight up. What it holds stays upright. */
export function Arm({ side, raised, children }: ArmProps) {
  const { lead } = useSetting();
  const [arm, hand] = [useMade(newArm), useMade(newHand)];
  const held = useRef<Group>(null);
  const shoulder = useAct<Group>((group, t, seconds) => {
    const turn = lead * side * (0.12 + raised(t, seconds) * 2.9);
    group.rotation.z = turn;
    if (held.current !== null) held.current.rotation.z = -turn;
  });
  return (
    <group ref={shoulder} position={[lead * side * 0.34, -0.1, 0.1]}>
      <mesh geometry={arm} material={solid("paper")} position={[0, -0.17, 0]} />
      <mesh geometry={hand} material={solid("blue")} position={[0, -0.36, 0]} />
      <group ref={held} position={[0, -0.36, 0.1]}>
        {children}
      </group>
    </group>
  );
}
