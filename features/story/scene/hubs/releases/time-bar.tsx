import type { Mesh } from "three";

import { minutes, sumOf } from "../../../logic/hubs/releases";
import { solid, type Tone } from "../../kit/palette";
import { useSetting } from "../../kit/setting";
import { useAct } from "../../kit/use-act";
import { useColumn } from "../../kit/use-column";

interface TimeBarProps {
  readonly tone: (t: number) => Tone;
  readonly from: (t: number) => number;
  readonly long: (t: number) => number;
  readonly thick: number;
  readonly y: number;
}

const room = 6.15;
const perMinute = room / sumOf(minutes.actual);

/** A bar along the evening: it begins at a minute and is as long as the minutes that ran. */
export function TimeBar({ tone, from, long, thick, y }: TimeBarProps) {
  const { lead } = useSetting();
  const column = useColumn(thick, 0.06);
  const bar = useAct<Mesh>((mesh, t) => {
    const length = long(t) * perMinute;
    mesh.visible = length > 0.02;
    mesh.material = solid(tone(t));
    mesh.position.x = lead * (from(t) * perMinute - room / 2);
    column.stretchTo(Math.max(0.02, length));
  });
  return (
    <mesh
      ref={bar}
      geometry={column.geometry}
      material={solid("dim")}
      position={[0, y, 0.09]}
      rotation={[0, 0, (-lead * Math.PI) / 2]}
    />
  );
}
