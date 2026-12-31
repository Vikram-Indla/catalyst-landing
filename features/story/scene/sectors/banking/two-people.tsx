import { range } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { passedAt, rule } from "../../../logic/sectors/banking";
import type { HubSceneProps } from "../../hubs/hub-stage";
import type { StatusTone } from "../../kit/palette";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { OutOf } from "../../parts/out-of";
import { Person } from "../../parts/person";
import { Plate } from "../../parts/plate";
import { Tinted } from "../../parts/tinted";
import { Wire } from "../../parts/wire";

type TwoPeopleProps = Pick<HubSceneProps<"banking">, "words">;

const decided = 3.56;

function Tests({ words }: TwoPeopleProps) {
  return (
    <Move pose={(t) => ({ y: -1.35, size: during(t, 3.12, 3.94) })}>
      <Move pose={() => ({ x: -1.35 })}>
        <OutOf value={passedAt} whole={words.tests} size={0.56} />
      </Move>
      {range(rule.tests).map((n) => (
        <Move key={n} pose={() => ({ x: (n - (rule.tests - 1) / 2) * 0.36, y: -0.75 })}>
          <Tinted
            size={[0.28, 0.42, 0.14]}
            round={0.08}
            tone={(t) => (n < passedAt(t) ? "green" : "frame")}
          />
        </Move>
      ))}
    </Move>
  );
}

/** The one who asks and the one who approves, with the change and its tests between them. */
export function TwoPeople({ words }: TwoPeopleProps) {
  const people: readonly {
    x: number;
    who: { name: string; note: string };
    says: string;
    tone: StatusTone;
  }[] = [
    { x: -2.55, who: words.asks, says: words.refused, tone: "idle" },
    { x: 2.55, who: words.checks, says: words.approved, tone: "good" },
  ];
  return (
    <>
      <Wire
        from={[-2.1, 0.95]}
        to={[2.1, 0.95]}
        tone={(t) => (t > decided ? "green" : "mute")}
        thick={0.05}
        drawn={(t) => span(t, 3.12, 3.5) * (1 - span(t, 3.9, 4))}
      />
      {people.map(({ x, who, says, tone }) => (
        <Move key={who.name} pose={(t) => ({ x, y: 1, size: during(t, 3.04, 3.94) * 1.5 })}>
          <Person name={who.name} note={who.note} tone={tone === "good" ? "blue" : "sky"} />
          <Move pose={(t) => ({ y: 0.68, z: 0.1, size: span(t, decided, decided + 0.1) })}>
            <Chip states={[{ text: says, tone }]} size={0.105} />
          </Move>
        </Move>
      ))}
      <Move
        pose={(t) => ({
          x: -0.7 + span(t, 3.3, 3.54) * 1,
          y: 0.95,
          z: 0.3,
          size: during(t, 3.1, 3.94),
        })}
      >
        <Plate
          wide={2.5}
          tall={0.8}
          deep={0.14}
          title={words.change}
          mark={kinds.release}
          letters={0.17}
        />
      </Move>
      <Tests words={words} />
    </>
  );
}
