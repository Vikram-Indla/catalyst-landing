import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { waits } from "../../../logic/sectors/telecom";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Count } from "../../parts/count";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";

type ReasonsProps = Pick<HubSceneProps<"telecom">, "words">;

/** What the waiting sites wait for, as three columns with their numbers. */
export function Reasons({ words }: ReasonsProps) {
  return words.waits.map((name, group) => (
    <Move
      key={name}
      pose={(t) => ({
        x: (group - 1) * 2.3,
        y: -0.1,
        z: -0.25,
        size: during(t, 1.03 + group * 0.03, 1.94),
      })}
    >
      <Slab size={[2.1, 5.2, 0.12]} round={0.2} tone="lane" />
      <Count
        value={(t) => nth(waits, group) * span(t, 1.16, 1.5)}
        size={0.56}
        align="center"
        at={[0, 2.12, 0.1]}
      />
      <Label text={name} size={0.2} weight={600} align="center" at={[0, 1.66, 0.1]} />
    </Move>
  ));
}
