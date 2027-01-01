import { nth } from "@/shared/functions/list/list";

import { during } from "../../../logic/easing";
import { checks, runs } from "../../../logic/hubs/tests";
import { useSetting } from "../../kit/setting";
import { BarChart } from "../../parts/bar-chart";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import type { HubSceneProps } from "../hub-stage";

type RunsProps = Pick<HubSceneProps<"tests">, "words">;

const high = 3.6;

/** Each run and how many checks passed in it, up to the line where all of them do. */
export function Runs({ words }: RunsProps) {
  const { lead, start } = useSetting();
  return (
    <Move pose={(t) => ({ y: -2.1, size: during(t, 3.04, 3.94) })}>
      <BarChart
        wide={6}
        high={high}
        from={3.14}
        bars={words.runs.map((name, n) => ({
          name,
          value: nth(runs, n),
          tone: nth(runs, n) === checks.first ? "green" : "sky",
        }))}
      />
      {words.fixes.map((name, n) => (
        <Move key={name} pose={() => ({ x: (n - 1.5) * 1.5, y: -0.5, z: 0.19 })}>
          <Label text={name} size={0.135} weight={600} align="center" room={1.42} />
        </Move>
      ))}
      <Label
        text={words.inRuns}
        size={0.17}
        weight={600}
        ink="soft"
        align={start}
        at={[-lead * 3, high + 0.75, 0]}
      />
    </Move>
  );
}
