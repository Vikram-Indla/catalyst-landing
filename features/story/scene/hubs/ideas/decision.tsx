import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { asked, stageAt } from "../../../logic/hubs/ideas";
import { kinds } from "../../../logic/kinds";
import { useSetting } from "../../kit/setting";
import { BarChart } from "../../parts/bar-chart";
import { Fill } from "../../parts/fill";
import { Glyph } from "../../parts/glyph";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Tinted } from "../../parts/tinted";
import type { HubSceneProps } from "../hub-stage";
import { stopAt } from "./places";

type DecisionProps = Pick<HubSceneProps<"ideas">, "words">;

const long = stopAt(3) - stopAt(0);

function Stage({
  n,
  name,
  day,
}: {
  readonly n: number;
  readonly name: string;
  readonly day: string;
}) {
  const isPast = (t: number) => stageAt(t) > n - 0.1;
  return (
    <Move pose={() => ({ x: stopAt(n) })}>
      <Tinted
        size={[0.42, 0.42, 0.2]}
        round={0.2}
        at={[0, 0, 0.06]}
        tone={(t) => (isPast(t) ? "green" : "dim")}
      />
      <Move pose={(t) => ({ z: 0.18, size: isPast(t) ? 1 : 0 })}>
        <Glyph icon="check-mark" size={0.24} ink="on-tone" />
      </Move>
      <Label text={name} size={0.15} weight={600} align="center" at={[0, -0.42, 0.05]} />
      <Label text={day} size={0.12} ink="soft" align="center" at={[0, -0.65, 0.05]} />
    </Move>
  );
}

function Drafts({ words }: DecisionProps) {
  return words.drafts.map((name, n) => (
    <Move
      key={name}
      pose={(t) => ({
        x: (n - 1) * 2.1,
        y: -2.5,
        z: 0.1,
        size: span(t, 4.48 + n * 0.05, 4.6 + n * 0.05) * (1 - span(t, 4.94, 5.06)),
      })}
    >
      <Plate wide={2} tall={0.56} title={name} mark={kinds.story} letters={0.14} />
    </Move>
  ));
}

/** The way to a decision, stage by stage, with the reason that stays beside it, and what it changed. */
export function Decision({ words }: DecisionProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Move pose={(t) => ({ y: 0.3, size: during(t, 4.04, 4.94) })}>
        <Slab size={[long, 0.09, 0.06]} tone="frame" />
        <Fill size={[long, 0.09, 0.09]} tone="green" share={(t) => stageAt(t) / 3} />
        {words.stages.map((name, n) => (
          <Stage key={name} n={n} name={name} day={nth(words.stageDays, n)} />
        ))}
        <Move pose={(t) => ({ y: -1.6, z: 0.1, size: span(t, 4.44, 4.6) })}>
          <Slab size={[4.9, 0.95, 0.12]} round={0.12} />
          <Label
            text={words.reasonTitle}
            size={0.15}
            ink="soft"
            align={start}
            at={[-lead * 2.2, 0.2, 0.08]}
          />
          <Label
            text={words.reason}
            size={0.2}
            weight={600}
            align={start}
            at={[-lead * 2.2, -0.16, 0.08]}
          />
        </Move>
      </Move>
      <Drafts words={words} />
      <Move pose={(t) => ({ y: -2.2, size: during(t, 5.08, 7) })}>
        <Label text={words.asked} size={0.17} weight={600} align="center" at={[0, 3.18, 0]} />
        <BarChart
          wide={5.8}
          high={2.2}
          from={5.16}
          bars={words.months.map((name, n) => ({
            name,
            value: nth(asked, n),
            tone: n < 3 ? "blue" : "green",
          }))}
        />
      </Move>
    </>
  );
}
