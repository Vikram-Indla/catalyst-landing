import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { clockText } from "../../../logic/hubs/incidents";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Slab } from "../../parts/slab";
import { Wire } from "../../parts/wire";
import type { HubSceneProps } from "../hub-stage";

type OwnerProps = Pick<HubSceneProps<"incidents">, "words">;

const spots: readonly (readonly [x: number, y: number])[] = [
  [-2.6, 0.55],
  [-2.1, -1.55],
  [2.1, -1.55],
  [2.6, 0.55],
];

/** One person who has it, in the middle, and the others who can follow. */
export function Owner({ words }: OwnerProps) {
  return (
    <>
      {words.followers.map((name, n) => {
        const [x, y] = nth(spots, n);
        return (
          <group key={name}>
            <Wire
              from={[x, y]}
              to={[0, -0.25]}
              drawn={(t) => span(t, 2.3 + n * 0.05, 2.5 + n * 0.05) * (1 - span(t, 2.92, 3))}
            />
            <Move
              pose={(t, seconds) => ({
                x,
                y: y + Math.sin(seconds * 0.9 + n) * 0.04,
                z: 0.1,
                size: during(t, 2.22 + n * 0.05, 2.94) * 0.95,
              })}
            >
              <Person name={name} note={nth(words.followersFrom, n)} tone="dim" />
            </Move>
          </group>
        );
      })}
      <Move pose={(t) => ({ y: -0.2, z: 0.35, size: during(t, 2.06, 2.94) * 1.95 })}>
        <Slab size={[0.9, 0.9, 0.05]} round={0.42} tone="tile" at={[0, 0.02, -0.25]} />
        <Person name={words.owner} note={words.role} tone="blue" />
        <Move pose={(t) => ({ y: 0.68, z: 0.1, size: span(t, 2.34, 2.46) })}>
          <Chip states={[{ text: clockText(5), tone: "good" }]} size={0.1} />
        </Move>
      </Move>
    </>
  );
}
