import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Wire } from "../../parts/wire";
import type { HubSceneProps } from "../hub-stage";

type LinksProps = Pick<HubSceneProps<"folio">, "words">;

const marks = [kinds.project, kinds.story, kinds.release];

/** The work the page belongs to: each tied to it, so either leads to the other. */
export function Links({ words }: LinksProps) {
  return words.links.map(({ type, name }, n) => {
    const y = 1.6 - n * 1.6;
    const from = 2.2 + n * 0.1;
    return (
      <group key={type}>
        <Wire
          from={[-1.2, 0]}
          to={[0.6, y]}
          tone="blue"
          thick={0.05}
          drawn={(t) => span(t, from, from + 0.18) * (1 - span(t, 2.92, 3))}
        />
        <Move pose={(t) => ({ x: 1.85, y, z: 0.05, size: during(t, from + 0.06, 2.94) })}>
          <Plate
            wide={2.75}
            tall={0.9}
            title={name}
            note={type}
            mark={nth(marks, n)}
            letters={0.165}
          />
        </Move>
      </group>
    );
  });
}
