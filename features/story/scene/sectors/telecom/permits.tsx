import { range } from "@/shared/functions/list/list";

import { arc, during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";

type PermitsProps = Pick<HubSceneProps<"telecom">, "words">;

const letters = 12;
const isApproved = (t: number) => t > 2.52;

function Letter({ n }: { readonly n: number }) {
  const [column, row] = [n % 6, Math.floor(n / 6)];
  return (
    <Move
      pose={(t, seconds) => {
        const sent = span(t, 2.2 + n * 0.008, 2.4 + n * 0.008);
        return {
          x: (column - 2.5) * 1.1 * (1 - sent),
          y: (1.95 - row * 1.15) * (1 - sent) + 1.7 * sent + Math.sin(seconds + n) * 0.03,
          z: arc(sent) * 0.8,
          tilt: Math.sin(n * 2.3) * 0.16 * (1 - sent),
          size: span(t, 2.02 + n * 0.006, 2.12 + n * 0.006) * (1 - sent * 0.9) * (t > 2.5 ? 0 : 1),
        };
      }}
    >
      <Slab size={[0.72, 0.92, 0.06]} round={0.08} tone="paper" />
      {range(3).map((line) => (
        <Slab key={line} size={[0.44, 0.05, 0.02]} tone="mute" at={[0, 0.2 - line * 0.17, 0.04]} />
      ))}
    </Move>
  );
}

/** Many letters, sent one by one, which become a single request with an owner and an answer for all. */
export function Permits({ words }: PermitsProps) {
  return (
    <>
      {range(letters).map((n) => (
        <Letter key={n} n={n} />
      ))}
      <Move pose={(t) => ({ y: 1.75, z: 0.3, size: during(t, 2.32, 2.94) })}>
        <Plate
          wide={5}
          tall={0.96}
          deep={0.16}
          title={words.request}
          mark={kinds.page}
          letters={0.23}
        />
        <Chip
          states={[
            { text: words.waiting, tone: "warn" },
            { text: words.approved, tone: "good" },
          ]}
          now={(t) => (isApproved(t) ? 1 : 0)}
          size={0.165}
          at={[0, -0.76, 0.1]}
        />
      </Move>
      <Move pose={(t) => ({ y: -0.2, z: 0.2, size: during(t, 2.36, 2.94) * 1.4 })}>
        <Person name={words.owner} note={words.role} tone="blue" />
      </Move>
    </>
  );
}
