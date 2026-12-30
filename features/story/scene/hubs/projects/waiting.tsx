import { nth } from "@/shared/functions/list/list";

import { during } from "../../../logic/easing";
import { daysIn } from "../../../logic/hubs/projects";
import { BarChart } from "../../parts/bar-chart";
import { Chip } from "../../parts/chip";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import type { HubSceneProps } from "../hub-stage";

type WaitingProps = Pick<HubSceneProps<"projects">, "words">;

/** How long the work stays in each status, with the one where it only waits. */
export function Waiting({ words }: WaitingProps) {
  return (
    <Move pose={(t) => ({ y: -2.1, size: during(t, 4.04, 4.96) })}>
      <Label text={words.days} size={0.19} weight={650} align="center" at={[0, 4.62, 0]} />
      <BarChart
        wide={6}
        high={3}
        from={4.14}
        bars={words.status.map((name, n) => ({
          name,
          value: nth(daysIn, n),
          tone: n === 2 ? "amber" : "blue",
        }))}
      />
      <Move pose={() => ({ x: 0.75, y: 3.78, z: 0.3 })}>
        <Chip
          states={[{ text: words.stuck, tone: "warn" }]}
          now={(t) => (t > 4.5 ? 0 : -1)}
          size={0.14}
        />
      </Move>
    </Move>
  );
}
