import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { behind } from "../../../logic/sectors/government";
import type { HubSceneProps } from "../../hubs/hub-stage";
import type { Tone } from "../../kit/palette";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Plate } from "../../parts/plate";
import { Wire } from "../../parts/wire";

type LandMapProps = Pick<HubSceneProps<"government">, "words">;

const isPromised = (t: number) => t > 2.46;
const toneAt = (t: number): Tone => (isPromised(t) ? "green" : "red");

function Owner({ name }: { readonly name: string }) {
  return (
    <Move pose={(t) => ({ x: -2.3, y: 0.1, z: 0.2, size: during(t, 2.4, 2.94) * 1.5 })}>
      <Person name={name} tone="blue" />
    </Move>
  );
}

/** What one agency needs from another, first without an owner or a date and then as a promise with both. */
export function LandMap({ words }: LandMapProps) {
  const ends = [
    { name: nth(words.agencies, 4), note: words.giver, y: 2.05 },
    { name: nth(words.agencies, behind), note: words.taker, y: -2.05 },
  ];
  return (
    <>
      {ends.map(({ name, note, y }) => (
        <Move key={name} pose={(t) => ({ x: 0.7, y, size: during(t, 2.04, 2.94) })}>
          <Plate
            wide={3.4}
            tall={0.86}
            title={name}
            note={note}
            mark={kinds.office}
            letters={0.19}
          />
        </Move>
      ))}
      <Wire
        from={[0.7, 1.6]}
        to={[0.7, -1.6]}
        tone={toneAt}
        thick={0.06}
        drawn={(t) => span(t, 2.14, 2.34) * (1 - span(t, 2.9, 3))}
      />
      <Move pose={(t) => ({ x: 0.7, y: 0.18, z: 0.3, size: during(t, 2.1, 2.94) })}>
        <Plate
          wide={3.9}
          tall={0.94}
          deep={0.16}
          title={words.promise}
          mark={kinds.page}
          letters={0.24}
        />
        <Chip
          states={[
            { text: words.open, tone: "bad" },
            { text: words.promised, tone: "good" },
          ]}
          now={(t) => (isPromised(t) ? 1 : 0)}
          size={0.155}
          at={[0, -0.72, 0.1]}
        />
      </Move>
      <Owner name={words.owner} />
    </>
  );
}
