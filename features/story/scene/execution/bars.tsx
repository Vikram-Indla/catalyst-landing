import type { Mesh } from "three";

import { span } from "../../logic/easing";
import { datesAt, landedAt, planOf, type Standing, standingOf } from "../../logic/projects";
import { solid, type Tone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { useColumn } from "../kit/use-column";
import { acrossOf, rowOf } from "./places";

const tones: Readonly<Record<Standing, Tone>> = {
  claimed: "green",
  late: "red",
  waiting: "amber",
  done: "blue",
};

interface BarsProps {
  readonly n: number;
}

/** A project's two bars: the dates it has now, and the first plan, which stays under them. */
export function Bars({ n }: BarsProps) {
  const { lead } = useSetting();
  const [now, plan] = [useColumn(0.24, 0.22), useColumn(0.07, 0.08)];
  const turn = (-lead * Math.PI) / 2;
  const [planned, end] = planOf(n);
  const first = useAct<Mesh>((mesh, t) => {
    const grown = span(t, 3.16 + n * 0.03, 3.36 + n * 0.03);
    mesh.visible = grown > 0.01;
    plan.stretchTo((acrossOf(end) - acrossOf(planned)) * grown);
  });
  const bar = useAct<Mesh>((mesh, t) => {
    const [from, to] = datesAt(n, t);
    const grown = span(t, 3.1 + n * 0.03, 3.34 + n * 0.03);
    mesh.visible = landedAt(n, t) > 0.5 && grown > 0.01;
    mesh.material = solid(tones[standingOf(n, t)]);
    mesh.position.x = lead * acrossOf(from);
    now.stretchTo((acrossOf(to) - acrossOf(from)) * grown);
  });
  return (
    <>
      <mesh
        ref={first}
        geometry={plan.geometry}
        material={solid("mute")}
        position={[lead * acrossOf(planned), rowOf(n) - 0.19, 0.02]}
        rotation={[0, 0, turn]}
      />
      <mesh
        ref={bar}
        geometry={now.geometry}
        material={solid("green")}
        position={[0, rowOf(n) + 0.03, 0.06]}
        rotation={[0, 0, turn]}
      />
    </>
  );
}
