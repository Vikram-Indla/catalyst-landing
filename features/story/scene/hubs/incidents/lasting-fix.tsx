import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { clock, clockText, months, passedAt } from "../../../logic/hubs/incidents";
import { kinds } from "../../../logic/kinds";
import { BarChart } from "../../parts/bar-chart";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Fill } from "../../parts/fill";
import { Wire } from "../../parts/wire";
import { Time } from "./time";
import type { HubSceneProps } from "../hub-stage";

type LastingFixProps = Pick<HubSceneProps<"incidents">, "words">;

function Took({ words }: LastingFixProps) {
  return (
    <Move pose={(t) => ({ y: 0.98, size: during(t, 4.1, 4.94) })}>
      <Move pose={() => ({ x: -2.6 })}>
        <Time value={(t) => clockText(passedAt(t))} size={0.42} />
      </Move>
      <Move pose={() => ({ x: 0.75 })}>
        <Slab size={[4.6, 0.16, 0.06]} tone="frame" at={[0, -0.12, 0]} />
        <Fill
          size={[4.6, 0.16, 0.12]}
          tone="green"
          share={(t) => passedAt(t) / clock.allowed}
          at={[0, -0.12, 0]}
        />
        <Label text={words.fix} size={0.15} ink="soft" align="center" at={[0, 0.18, 0]} />
      </Move>
    </Move>
  );
}

/** The time it took out of the time it had, the work that came of it, and the months that followed. */
export function LastingFix({ words }: LastingFixProps) {
  return (
    <>
      <Took words={words} />
      <Wire
        from={[-0.25, 2.25]}
        to={[0.4, 2.25]}
        tone="green"
        thick={0.05}
        drawn={(t) => span(t, 5.2, 5.34)}
      />
      <Move pose={(t) => ({ x: 1.78, y: 2.25, z: 0.2, size: during(t, 5.26, 7) })}>
        <Plate
          wide={3}
          tall={0.72}
          title={words.work}
          note={words.workType}
          mark={kinds.story}
          letters={0.138}
        />
      </Move>
      <Move pose={(t) => ({ y: -2.2, size: during(t, 5.08, 7) })}>
        <Label text={words.month} size={0.18} weight={600} align="center" at={[0, 3.36, 0]} />
        <BarChart
          wide={6.2}
          high={2.45}
          from={5.2}
          bars={words.months.map((name, n) => ({
            name,
            value: nth(months, n),
            tone: n < 3 ? "red" : "green",
          }))}
        />
      </Move>
    </>
  );
}
