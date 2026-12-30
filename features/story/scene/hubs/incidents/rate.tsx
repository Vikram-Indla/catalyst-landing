import { range } from "@/shared/functions/list/list";

import { during, ramp, span } from "../../../logic/easing";
import { night } from "../../../logic/hubs/incidents";
import { useSetting } from "../../kit/setting";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Trend } from "../../parts/trend";
import type { HubSceneProps } from "../hub-stage";

type RateProps = Pick<HubSceneProps<"incidents">, "words">;

function Board({ name }: { readonly name: string }) {
  const { lead, start } = useSetting();
  return (
    <>
      <Slab size={[6.6, 2.75, 0.1]} round={0.18} at={[0, 0.95, -0.06]} />
      <Label
        text={name}
        size={0.165}
        weight={600}
        ink="soft"
        align={start}
        at={[-lead * 3, 2.02, 0.01]}
      />
      {range(3).map((line) => (
        <Slab key={line} size={[6, 0.025, 0.02]} tone="frame" at={[0, line * 0.8, 0.01]} />
      ))}
    </>
  );
}

/** Payments in a minute: the line that falls when the night goes wrong, and climbs again when it is put right. */
export function Rate({ words }: RateProps) {
  return (
    <>
      <Move pose={(t) => ({ y: -2, size: during(t, -1, 0.94) })}>
        <Board name={words.rate} />
        <Trend
          heights={night.stops}
          wide={5.8}
          drawn={(t) => 0.9 + 0.1 * ramp(t, 0, 0.7)}
          tone={() => "red"}
        />
      </Move>
      <Move pose={(t) => ({ y: -2.15, z: 0, size: during(t, 4.04, 4.94) })}>
        <Board name={words.rate} />
        <Trend
          heights={night.returns}
          wide={5.8}
          drawn={(t) => 0.2 + 0.8 * span(t, 4.1, 4.56)}
          tone={(t) => (t > 4.3 ? "green" : "red")}
        />
      </Move>
    </>
  );
}
