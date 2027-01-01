import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { daysIn } from "../../../logic/hubs/projects";
import { kinds } from "../../../logic/kinds";
import { BarChart } from "../../parts/bar-chart";
import { Chip } from "../../parts/chip";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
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
      {words.held.map((name, n) => (
        <Move
          key={name}
          pose={(t, seconds) => ({
            x: -1.6,
            y: 3.3 - n * 0.68,
            z: 0.3 + Math.sin(seconds * 1.1 + n) * 0.04,
            tilt: 0.02 * (n - 1),
            size: span(t, 4.4 + n * 0.06, 4.54 + n * 0.06),
          })}
        >
          <Plate
            wide={2.6}
            tall={0.58}
            title={name}
            note={words.heldBy}
            mark={kinds.task}
            letters={0.145}
          />
        </Move>
      ))}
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
