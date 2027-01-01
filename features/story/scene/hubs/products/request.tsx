import { nth } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { arc, span } from "../../../logic/easing";
import { deliveredAt, pile, placeOf, room } from "../../../logic/hubs/products";
import { kinds } from "../../../logic/kinds";
import { Badge } from "../../parts/badge";
import { Move, type Pose } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { roadAt } from "../../../logic/hubs/course";

interface RequestProps {
  readonly n: number;
  readonly name: string;
  readonly by: string;
}

const isKept = (n: number) => placeOf(n, true) < room;
const rowOf = (n: number) => 2.4 - n * 0.52 - (n >= room ? 0.42 : 0);

function sizeOf(n: number, t: number): number {
  const isFirst = n === 0;
  const away = isFirst ? 1 : 1 - span(t, 0.98, 1.16) + span(t, 2 + n * 0.02, 2.2 + n * 0.02);
  const isLeft = n >= room ? 1 - span(t, 2.96, 3.12) : 1;
  return away * isLeft * along(t, 1, [1.02, isFirst ? 1.35 : 1], [2.02, 0.92], [3.02, 0.96]);
}

function poseOf(n: number, t: number, seconds: number): Pose {
  const place = nth(pile, n);
  const free = 1 - span(t, 0.98, 1.3);
  const drift = Math.sin(seconds * 0.8 + n * 1.7) * 0.05 * free;
  const [before, after] = [roadAt(placeOf(n, false)), roadAt(placeOf(n, true))];
  const moved = span(t, 4.2, 4.6);
  return {
    x: along(
      t,
      ((place % 3) - 1) * 2.2,
      [1.02, 0],
      [2.02, -2.15],
      [3.02, before.x],
      [4.2, after.x],
    ),
    y:
      along(
        t,
        1.1 - Math.floor(place / 3) * 1.05,
        [1.02, 2.2],
        [2.02, rowOf(n)],
        [3.02, before.card],
        [4.2, after.card],
      ) + drift,
    z: 0.12 + free * ((place * 7) % 5) * 0.16 + arc(moved) * (n > 0 ? 0.6 : 0),
    size: sizeOf(n, t),
    tilt: free * (((place * 5) % 7) - 3) * 0.035,
  };
}

/** One request: in the pile where all are urgent, then in its place in the order, then on the road. */
export function Request({ n, name, by }: RequestProps) {
  return (
    <Move pose={(t, seconds) => poseOf(n, t, seconds)}>
      <Plate wide={2.02} tall={0.52} title={name} note={by} mark={kinds.urgent} letters={0.135}>
        <Move pose={(t) => ({ x: -0.693, z: 0.04, size: t > 2.2 ? 1 : 0 })}>
          <Badge mark={kinds.change} size={0.285} />
        </Move>
        <Move
          pose={(t) => ({
            x: -0.693,
            z: 0.08,
            size: t > deliveredAt(placeOf(n, true)) && isKept(n) ? 1 : 0,
          })}
        >
          <Badge mark={kinds.done} size={0.285} />
        </Move>
      </Plate>
    </Move>
  );
}
