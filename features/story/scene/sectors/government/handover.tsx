import { during, span } from "../../../logic/easing";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Glyph } from "../../parts/glyph";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Slab } from "../../parts/slab";
import { useSetting } from "../../kit/setting";

type HandoverProps = Pick<HubSceneProps<"government">, "words">;

interface DecisionProps {
  readonly n: number;
  readonly name: string;
  readonly date: string;
}

function Decision({ n, name, date }: DecisionProps) {
  const { lead, start, end } = useSetting();
  const from = 4.05 + n * 0.04;
  const read = 4.42 + n * 0.07;
  return (
    <Move
      pose={(t) => ({
        y: 0.25 - n * 0.78,
        z: (span(t, read, read + 0.06) - span(t, read + 0.08, read + 0.2)) * 0.5,
        size: during(t, from, 4.94),
      })}
    >
      <Slab size={[6.1, 0.66, 0.12]} round={0.14} />
      <Slab size={[0.36, 0.36, 0.06]} round={0.16} tone="green" at={[-lead * 2.72, 0, 0.08]} />
      <Glyph icon="check-mark" size={0.22} ink="on-tone" at={[-lead * 2.72, 0, 0.12]} />
      <Label
        text={name}
        size={0.185}
        weight={600}
        align={start}
        room={3.9}
        at={[-lead * 2.4, 0, 0.08]}
      />
      <Label text={date} size={0.165} ink="soft" align={end} at={[lead * 2.8, 0, 0.08]} />
    </Move>
  );
}

/** One director leaves and another comes, and the decisions between them stay where they are. */
export function Handover({ words }: HandoverProps) {
  return (
    <>
      <Move
        pose={(t) => ({
          x: -1.6 - span(t, 4.3, 4.5) * 1.4,
          y: 1.75,
          size: during(t, 4.02, 4.36) * 1.45,
        })}
      >
        <Person name={words.leaves.name} note={words.leaves.note} tone="dim" />
      </Move>
      <Move
        pose={(t) => ({
          x: 1.6 * (1 - span(t, 4.4, 4.6)),
          y: 1.75,
          size: during(t, 4.3, 4.94) * 1.45,
        })}
      >
        <Person name={words.comes.name} note={words.comes.note} tone="blue" />
      </Move>
      {words.decisions.map(({ name, date }, n) => (
        <Decision key={name} n={n} name={name} date={date} />
      ))}
    </>
  );
}
