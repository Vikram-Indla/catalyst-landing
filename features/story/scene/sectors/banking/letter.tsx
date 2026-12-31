import { range } from "@/shared/functions/list/list";

import { during } from "../../../logic/easing";
import { leftAt, rule } from "../../../logic/sectors/banking";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { useSetting } from "../../kit/setting";
import { Dial } from "../../parts/dial";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Tally } from "../../parts/tally";

type LetterProps = Pick<HubSceneProps<"banking">, "words">;

const lines = [2.1, 1.9, 2.1, 1.6, 2.1, 1.95, 1.2] as const;

function Sheets({ words }: LetterProps) {
  const { lead, start } = useSetting();
  return (
    <>
      {range(4).map((sheet) => (
        <Slab
          key={sheet}
          size={[2.7, 3.7, 0.07]}
          round={0.14}
          tone="paper"
          at={[lead * (3 - sheet) * 0.09, (3 - sheet) * 0.08, sheet * 0.1 - 0.35]}
        />
      ))}
      <Label
        text={words.rule}
        size={0.27}
        weight={650}
        ink="on-tone"
        align={start}
        at={[-lead * 1.05, 1.3, 0.02]}
      />
      <Label
        text={words.pages}
        size={0.17}
        ink="on-tone"
        align={start}
        at={[-lead * 1.05, 0.95, 0.02]}
      />
      {lines.map((long, line) => (
        <Slab
          key={[line, long].join()}
          size={[long, 0.075, 0.02]}
          tone="frame"
          at={[-lead * (1.05 - long / 2), 0.5 - line * 0.29, 0.01]}
        />
      ))}
    </>
  );
}

/** The rule as it arrives: many pages, and a clock that already runs. */
export function Letter({ words }: LetterProps) {
  return (
    <>
      <Move
        pose={(t, seconds) => ({
          x: -1.7,
          y: Math.sin(seconds * 0.8) * 0.04,
          turn: 0.16,
          size: during(t, -1, 0.92) * 1.12,
        })}
      >
        <Sheets words={words} />
      </Move>
      <Move pose={(t) => ({ x: 1.85, y: 0.1, size: during(t, -1, 0.92) })}>
        <Dial
          radius={1.35}
          thick={0.15}
          share={(t) => leftAt(t) / rule.days}
          tone={() => "amber"}
        />
        <Tally value={leftAt} label={words.left} size={0.85} at={[0, 0.16, 0]} />
      </Move>
    </>
  );
}
