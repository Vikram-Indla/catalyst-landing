import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { complaints, complaintsAt } from "../../../logic/sectors/telecom";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Count } from "../../parts/count";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Trend } from "../../parts/trend";
import { Wire } from "../../parts/wire";

type CallsProps = Pick<HubSceneProps<"telecom">, "words">;

const marks = [kinds.goal, kinds.site, kinds.done] as const;

/** Complaints as a line that falls, over the goal, the work and the result that belong together. */
export function Calls({ words }: CallsProps) {
  return (
    <>
      <Move pose={(t) => ({ y: 0.65, size: during(t, 4.03, 4.94) })}>
        <Slab size={[6.6, 3.9, 0.1]} round={0.22} at={[0, 0, -0.08]} />
        <Label text={words.complaints} size={0.19} weight={600} align="center" at={[0, 1.6, 0]} />
        <Move pose={() => ({ x: 2.1, y: 0.62 })}>
          <Count value={complaintsAt} size={0.74} align="center" />
        </Move>
        <Move pose={() => ({ y: -1.6 })}>
          <Slab size={[6, 0.03, 0.02]} tone="frame" />
          <Trend
            heights={complaints.line}
            wide={5.6}
            drawn={(t) => span(t, 4.1, 4.56)}
            tone={(t) => (t > 4.42 ? "green" : t > 4.3 ? "amber" : "red")}
          />
        </Move>
      </Move>
      {words.chain.map(({ name, note }, n) => (
        <Move
          key={name}
          pose={(t) => ({ x: (n - 1) * 2.24, y: -2.12, size: during(t, 4.3 + n * 0.06, 4.94) })}
        >
          <Plate
            wide={2.06}
            tall={0.84}
            title={name}
            note={note}
            mark={nth(marks, n)}
            letters={0.135}
          />
        </Move>
      ))}
      <Wire
        from={[-2.24, -2.12]}
        to={[2.24, -2.12]}
        tone="green"
        thick={0.06}
        drawn={(t) => span(t, 4.34, 4.52) * (1 - span(t, 4.92, 5))}
      />
    </>
  );
}
