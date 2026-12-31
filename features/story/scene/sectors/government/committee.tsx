import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { votes, yesAt, yesesAt } from "../../../logic/sectors/government";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Chip } from "../../parts/chip";
import { Count } from "../../parts/count";
import { Dial } from "../../parts/dial";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Plate } from "../../parts/plate";

type CommitteeProps = Pick<HubSceneProps<"government">, "words">;

const seats: readonly (readonly [x: number, y: number])[] = [
  [-2.75, -0.45],
  [-1.95, 1.5],
  [0, 2.2],
  [1.95, 1.5],
  [2.75, -0.45],
];

function Member({ n, words }: CommitteeProps & { readonly n: number }) {
  const [x, y] = nth(seats, n);
  const order = votes.yes.findIndex((member) => member === n);
  return (
    <Move
      pose={(t, seconds) => ({
        x,
        y: y + Math.sin(seconds * 0.9 + n) * 0.03,
        size: during(t, 3.04 + n * 0.02, 3.94) * 1.1,
      })}
    >
      <Person name={nth(words.members, n)} tone={order === -1 ? "dim" : "sky"} />
      <Move
        pose={(t) => ({
          y: 0.66,
          z: 0.1,
          size: order === -1 ? 0 : span(t, yesAt(order), yesAt(order) + 0.1),
        })}
      >
        <Chip states={[{ text: words.yes, tone: "good" }]} size={0.13} />
      </Move>
    </Move>
  );
}

/** Five members around one request: the ring fills with each yes, and the third one closes it. */
export function Committee({ words }: CommitteeProps) {
  const isClosed = (t: number) => yesesAt(t) >= votes.needed;
  return (
    <>
      {words.members.map((name, n) => (
        <Member key={name} n={n} words={words} />
      ))}
      <Move pose={(t) => ({ y: -0.2, size: during(t, 3.06, 3.94) })}>
        <Dial
          radius={1}
          thick={0.13}
          share={(t) =>
            votes.yes.reduce(
              (sum, _, order) => sum + span(t, yesAt(order), yesAt(order) + 0.1),
              0,
            ) / votes.needed
          }
          tone={(t) => (isClosed(t) ? "green" : "blue")}
        />
        <Count value={yesesAt} size={0.7} align="center" at={[0, 0.02, 0.1]} />
      </Move>
      <Move pose={(t) => ({ y: -1.52, size: during(t, 3.1, 3.94) })}>
        <Label text={words.needed} size={0.17} ink="soft" align="center" />
      </Move>
      <Move pose={(t) => ({ y: -2.2, z: 0.2, size: during(t, 3.08, 3.94) })}>
        <Plate wide={4.6} tall={0.78} title={words.request} mark={kinds.change} letters={0.2} />
        <Move pose={() => ({ x: 1.5, z: 0.1 })}>
          <Chip
            states={[
              { text: words.waiting, tone: "warn" },
              { text: words.approved, tone: "good" },
            ]}
            now={(t) => (isClosed(t) ? 1 : 0)}
            size={0.14}
          />
        </Move>
      </Move>
    </>
  );
}
