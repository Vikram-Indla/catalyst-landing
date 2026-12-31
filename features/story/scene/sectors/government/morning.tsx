import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { agencies, reportDays } from "../../../logic/sectors/government";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { BarChart } from "../../parts/bar-chart";
import { Chip } from "../../parts/chip";
import { Count } from "../../parts/count";
import { Dial } from "../../parts/dial";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";

type MorningProps = Pick<HubSceneProps<"government">, "words">;

/** The report as it stands at seven in the morning, and how the days it takes have gone down. */
export function Morning({ words }: MorningProps) {
  return (
    <>
      <Move pose={(t) => ({ x: -0.75, y: 2.3, size: during(t, 5.04, 7) })}>
        <Label text={words.hour} size={0.62} weight={650} align="center" />
      </Move>
      <Move pose={(t) => ({ x: 1.35, y: 2.28, size: during(t, 5.3, 7) })}>
        <Chip states={[{ text: words.fresh, tone: "good" }]} size={0.17} />
      </Move>
      {words.agencies.map((name, n) => {
        const { last } = nth(agencies, n);
        const grown = (t: number) => span(t, 5.1 + n * 0.05, 5.4 + n * 0.05);
        return (
          <Move
            key={name}
            pose={(t) => ({ x: (n - 2) * 1.36, y: 1.05, size: during(t, 5.05 + n * 0.03, 7) })}
          >
            <Dial
              radius={0.47}
              thick={0.075}
              share={(t) => (last / 100) * grown(t)}
              tone={() => "green"}
            />
            <Count value={(t) => last * grown(t)} size={0.27} align="center" at={[0, 0, 0.1]} />
            <Label text={name} size={0.15} weight={600} align="center" at={[0, -0.78, 0.1]} />
          </Move>
        );
      })}
      <Move pose={(t) => ({ y: -2.25, size: during(t, 5.12, 7) })}>
        <Label text={words.days} size={0.18} weight={600} align="center" at={[0, 1.98, 0]} />
        <BarChart
          wide={5.6}
          high={1.3}
          from={5.24}
          bars={words.months.map((name, n) => ({
            name,
            value: nth(reportDays, n),
            tone: n < 2 ? "amber" : "green",
          }))}
        />
      </Move>
    </>
  );
}
