import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { doneAt, late, tasks } from "../../../logic/hubs/tasks";
import { useSetting } from "../../kit/setting";
import { Chip } from "../../parts/chip";
import { Count } from "../../parts/count";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Trend } from "../../parts/trend";
import type { HubSceneProps } from "../hub-stage";

type LateProps = Pick<HubSceneProps<"tasks">, "words">;

const [wide, step] = [5.2, 0.62];

function Falling({ words }: LateProps) {
  const { lead } = useSetting();
  return (
    <Move pose={(t) => ({ y: -1.6, size: during(t, 4.04, 4.94) })}>
      <Slab size={[6.6, 4.9, 0.1]} round={0.2} at={[0, 1.5, -0.08]} />
      <Label text={words.late} size={0.21} weight={650} align="center" at={[0, 3.62, 0]} />
      <Trend
        heights={late.map((count) => count * step)}
        wide={wide}
        drawn={(t) => span(t, 4.12, 4.56)}
        tone={(t) => (t > 4.52 ? "green" : t > 4.3 ? "amber" : "red")}
      />
      {words.days.map((name, day) => (
        <Move
          key={name}
          pose={(t) => ({
            x: (day / 4 - 0.5) * wide,
            z: 0.1,
            size: span(t, 4.1 + day * 0.09, 4.22 + day * 0.09),
          })}
        >
          <Label text={name} size={0.165} ink="soft" align="center" at={[0, -0.45, 0]} />
          <Label
            text={String(nth(late, day))}
            size={0.26}
            weight={650}
            align="center"
            at={[0, nth(late, day) * step + 0.36, 0.05]}
          />
          {day === 0 ? null : (
            <Chip
              states={[{ text: nth(words.cleared, day - 1), tone: "good" }]}
              size={0.105}
              at={[day < 4 ? lead * 0.45 : 0, nth(late, day) * step + 0.74, 0.07]}
            />
          )}
        </Move>
      ))}
    </Move>
  );
}

/** The overdue tasks from the first day to the last, and the last day itself with everything done. */
export function Late({ words }: LateProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Falling words={words} />
      <Move pose={(t) => ({ x: -0.9, y: 2.05, size: during(t, 5.04, 7) })}>
        <Count value={doneAt} size={0.66} align="center" />
        <Label
          text={`/ ${String(tasks.length)} ${words.done}`}
          size={0.24}
          ink="soft"
          align={start}
          at={[lead * 0.66, -0.06, 0]}
        />
      </Move>
      {words.streams.map((name, n) => (
        <Move
          key={name}
          pose={(t) => ({
            x: (n - 1) * 2.2,
            y: -2.25,
            size: span(t, 5.4 + n * 0.05, 5.54 + n * 0.05),
          })}
        >
          <Slab size={[2.05, 0.95, 0.1]} round={0.14} />
          <Label text={name} size={0.165} weight={600} align="center" at={[0, 0.2, 0.07]} />
          <Chip
            states={[{ text: nth(words.proof, n), tone: "good" }]}
            size={0.1}
            at={[0, -0.18, 0.08]}
          />
        </Move>
      ))}
    </>
  );
}
