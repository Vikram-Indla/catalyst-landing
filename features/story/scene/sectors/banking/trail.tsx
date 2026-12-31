import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Wire } from "../../parts/wire";

type TrailProps = Pick<HubSceneProps<"banking">, "words">;

const marks = [kinds.page, kinds.story, kinds.test, kinds.done, kinds.release] as const;
const spot = (n: number) => [(n % 2 === 0 ? -1 : 1) * 0.95, 2.1 - n * 1.06] as const;
const reached = (n: number) => 4.08 + n * 0.1;

/** One line of the rule, followed from the rule itself to the day it went live. */
export function Trail({ words }: TrailProps) {
  return words.trail.map(({ name, note }, n) => {
    const [x, y] = spot(n);
    return (
      <group key={name}>
        {n === 0 ? null : (
          <Wire
            from={spot(n - 1)}
            to={[x, y]}
            tone="green"
            thick={0.06}
            drawn={(t) => span(t, reached(n) - 0.06, reached(n) + 0.04) * (1 - span(t, 4.9, 5))}
          />
        )}
        <Move
          pose={(t) => ({
            x,
            y,
            z:
              0.1 +
              (span(t, reached(n), reached(n) + 0.1) -
                span(t, reached(n) + 0.1, reached(n) + 0.3)) *
                0.5,
            size: during(t, reached(n) - 0.02, 4.94),
          })}
        >
          <Plate
            wide={4.6}
            tall={0.84}
            title={name}
            note={note}
            mark={nth(marks, n)}
            letters={0.19}
          />
        </Move>
      </group>
    );
  });
}
