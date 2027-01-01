import { nth } from "@/shared/functions/list/list";

import { span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { Move, type Pose } from "../../parts/move";
import { Plate } from "../../parts/plate";
import type { HubSceneProps } from "../hub-stage";

type OfficesProps = Pick<HubSceneProps<"projects">, "words">;

const spots: readonly Required<Pick<Pose, "x" | "y" | "tilt">>[] = [
  { x: -2.15, y: 2.25, tilt: 0.07 },
  { x: 0.15, y: 2.6, tilt: -0.03 },
  { x: 2.3, y: 1.95, tilt: -0.08 },
  { x: -2.3, y: -2, tilt: -0.06 },
  { x: -0.1, y: -2.55, tilt: 0.04 },
  { x: 2.2, y: -2.1, tilt: 0.08 },
];

/** The offices that each got the law and think that another one has it. They drift apart until the work begins. */
export function Offices({ words }: OfficesProps) {
  return words.offices.map(({ name, says }, n) => {
    const { x, y, tilt } = nth(spots, n);
    return (
      <Move
        key={name}
        pose={(t, seconds) => {
          const gone = span(t, 0.74 + n * 0.03, 1 + n * 0.03);
          return {
            x: x * (1 - gone),
            y: y * (1 - gone) + Math.sin(seconds * 0.8 + n * 1.9) * 0.06,
            z: 0.1 - gone * 0.6,
            tilt: tilt + Math.sin(seconds * 0.5 + n) * 0.02,
            size: 1 - gone,
          };
        }}
      >
        <Plate
          wide={2.15}
          tall={0.66}
          title={name}
          note={says}
          mark={kinds.urgent}
          letters={0.155}
        />
      </Move>
    );
  });
}
