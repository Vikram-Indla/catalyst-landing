import type { ReactNode } from "react";
import type { Group } from "three";

import type { Mood } from "../../logic/robot";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { Slab } from "../parts/slab";
import { Arm } from "./arm";
import { Body } from "./body";
import { Head } from "./head";

interface RobotProps {
  readonly mood: (t: number, seconds: number) => Mood;
  readonly children?: ReactNode | undefined;
}

/** The small robot that stands for AI. It floats, looks around and uses its hands; what it is given it holds. */
export function Robot({ mood, children }: RobotProps) {
  const { lead } = useSetting();
  const whole = useAct<Group>((group, t, seconds) => {
    group.position.y = Math.sin(seconds * 1.7) * 0.05;
    group.rotation.z = Math.sin(seconds * 1.1) * 0.03;
    group.rotation.y = lead * mood(t, seconds).lookX * 0.18;
  });
  return (
    <group ref={whole}>
      <Head mood={mood} />
      <Body />
      <Slab size={[0.2, 0.05, 0.05]} tone="blue" at={[0, -0.14, 0.27]} />
      <Arm side={-1} raised={(t, seconds) => mood(t, seconds).left} />
      <Arm side={1} raised={(t, seconds) => mood(t, seconds).right}>
        {children}
      </Arm>
    </group>
  );
}
