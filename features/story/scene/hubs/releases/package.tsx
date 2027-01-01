import { nth } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { arc, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";
import { gateAt } from "./places";

type PackageProps = Pick<HubSceneProps<"releases">, "words">;

function Change({
  n,
  name,
  team,
}: {
  readonly n: number;
  readonly name: string;
  readonly team: string;
}) {
  return (
    <Move
      pose={(t, seconds) => {
        const packed = span(t, 0.62 + n * 0.04, 0.9 + n * 0.04);
        return {
          x: ((n % 2) * 2 - 1) * 1.6 * (1 - packed),
          y: (0.75 - Math.floor(n / 2) * 0.95) * (1 - packed) + Math.sin(seconds * 0.9 + n) * 0.04,
          z: 0.25 + arc(packed) * 0.5,
          size: 1 - packed * 0.7 - span(t, 1, 1.1) * 0.3,
        };
      }}
    >
      <Plate wide={2.8} tall={0.68} title={name} note={team} mark={kinds.change} letters={0.17} />
    </Move>
  );
}

/** The changes of three teams, packed as one release that moves on through the evening. */
export function Package({ words }: PackageProps) {
  return (
    <>
      <Move
        pose={(t) => ({
          x: along(
            t,
            0,
            [1.02, -2.7],
            [1.2, gateAt(0) + 0.72],
            [1.34, gateAt(1) + 0.72],
            [1.48, 2.75],
          ),
          y: along(t, 1.95, [1.02, -0.35]),
          z: 0.1,
          size: along(t, 1.15, [1.02, 0.62]) * (1 - span(t, 1.96, 2.12)),
        })}
      >
        <Slab size={[3.6, 0.8, 0.5]} round={0.18} tone="green" at={[0, 0, -0.3]} />
        <Plate wide={3.6} tall={0.8} title={words.name} mark={kinds.release} letters={0.24} />
      </Move>
      {words.changes.map((name, n) => (
        <Change key={name} n={n} name={name} team={nth(words.teams, n)} />
      ))}
    </>
  );
}
