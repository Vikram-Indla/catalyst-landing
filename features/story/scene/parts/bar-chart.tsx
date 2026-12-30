import type { Group, Mesh } from "three";

import { span } from "../../logic/easing";
import { solid, type Tone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { useColumn } from "../kit/use-column";
import { Label } from "./label";
import { Slab } from "./slab";

/** One bar of a chart: what it stands for, how much, and in which colour. */
export interface Bar {
  readonly name: string;
  readonly value: number;
  readonly tone: Tone;
}

interface BarChartProps {
  readonly bars: readonly Bar[];
  readonly wide: number;
  readonly high: number;
  readonly from: number;
}

interface RisingProps {
  readonly bar: Bar;
  readonly thick: number;
  readonly tall: number;
  readonly from: number;
}

function Rising({ bar: { name, value, tone }, thick, tall, from }: RisingProps) {
  const column = useColumn(thick, 0.36);
  const body = useAct<Mesh>((mesh, t) => {
    const height = tall * span(t, from, from + 0.3);
    mesh.visible = height > 0.01;
    column.stretchTo(Math.max(0.01, height));
  });
  const figure = useAct<Group>((group, t) => {
    const grown = span(t, from, from + 0.3);
    group.visible = grown > 0.3;
    group.position.y = tall * grown + 0.24;
  });
  return (
    <>
      <mesh ref={body} geometry={column.geometry} material={solid(tone)} position={[0, 0.03, 0]} />
      <group ref={figure} position={[0, 0, 0.19]} visible={false}>
        <Label text={String(value)} size={0.2} weight={650} align="center" />
      </group>
      <Label text={name} size={0.125} ink="soft" align="center" at={[0, -0.24, 0.19]} />
    </>
  );
}

/** A chart of upright bars on a floor; they rise one after the other from a moment of the story. */
export function BarChart({ bars, wide, high, from }: BarChartProps) {
  const { lead } = useSetting();
  const most = Math.max(...bars.map(({ value }) => value));
  const room = wide / bars.length;
  return (
    <group>
      <Slab size={[wide + 0.1, 0.05, 0.6]} tone="frame" />
      {bars.map((bar, index) => (
        <group key={bar.name} position={[lead * (index - (bars.length - 1) / 2) * room, 0, 0]}>
          <Rising
            bar={bar}
            thick={Math.min(0.72, room * 0.62)}
            tall={(bar.value / most) * high}
            from={from + index * 0.05}
          />
        </group>
      ))}
    </group>
  );
}
