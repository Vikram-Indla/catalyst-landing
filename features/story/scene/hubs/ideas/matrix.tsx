import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { others } from "../../../logic/hubs/ideas";
import type { Tone } from "../../kit/palette";
import { useSetting } from "../../kit/setting";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";
import { chart, spotOf } from "./places";

type MatrixProps = Pick<HubSceneProps<"ideas">, "words">;

const fields: readonly { readonly spot: readonly [number, number]; readonly tone: Tone }[] = [
  { spot: [0.25, 0.75], tone: "tile" },
  { spot: [0.75, 0.75], tone: "lane" },
  { spot: [0.25, 0.25], tone: "lane" },
  { spot: [0.75, 0.25], tone: "lane" },
];

function Field({ n, name }: { readonly n: number; readonly name: string }) {
  const { lead } = useSetting();
  const { spot, tone } = nth(fields, n);
  const { x, y } = spotOf(spot);
  return (
    <group position={[lead * x, y, 0]}>
      <Slab size={[chart.wide / 2 - 0.08, chart.tall / 2 - 0.08, 0.08]} round={0.12} tone={tone} />
      <Label
        text={name}
        size={0.155}
        weight={600}
        ink={n === 0 ? "text" : "soft"}
        align="center"
        at={[0, -chart.tall / 4 + 0.24, 0.06]}
      />
    </group>
  );
}

/** Every idea by its value and its effort: the quick wins on one side, the money pits on the other. */
export function Matrix({ words }: MatrixProps) {
  const { lead, start, end } = useSetting();
  const best = spotOf([0.25, 0.66]);
  const [left, floor] = [chart.x - chart.wide / 2, chart.y - chart.tall / 2];
  return (
    <Move pose={(t) => ({ size: during(t, 3.02, 3.94) })}>
      {words.fields.map((name, n) => (
        <Field key={name} n={n} name={name} />
      ))}
      <Label
        text={words.value}
        size={0.155}
        weight={600}
        align={start}
        at={[lead * left, chart.y + chart.tall / 2 + 0.2, 0]}
      />
      <Label
        text={words.effort}
        size={0.155}
        weight={600}
        align={end}
        at={[lead * (left + chart.wide), floor - 0.2, 0]}
      />
      {others.map((spot, n) => (
        <Move
          key={spot.join()}
          pose={(t) => ({
            ...spotOf(spot),
            z: 0.16,
            size: span(t, 3.2 + n * 0.03, 3.36 + n * 0.03),
          })}
        >
          <Slab size={[0.3, 0.3, 0.2]} round={0.15} tone={spot[1] > 0.5 ? "blue" : "dim"} />
          <Label text={nth(words.others, n)} size={0.115} align="center" at={[0, 0.27, 0.05]} />
        </Move>
      ))}
      <Move pose={(t) => ({ ...best, z: 0.2, size: span(t, 3.3, 3.5) })}>
        <Slab size={[0.46, 0.46, 0.26]} round={0.22} tone="green" />
      </Move>
    </Move>
  );
}
