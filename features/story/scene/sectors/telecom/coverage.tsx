import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { onAirAt } from "../../../logic/sectors/telecom";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { OutOf } from "../../parts/out-of";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";

type CoverageProps = Pick<HubSceneProps<"telecom">, "words">;

const onMap = (t: number) => Math.max(during(t, -1, 0.92), during(t, 5, 7));

/** The country as a map of masts, with how many are on air and the day the licence names. */
export function Coverage({ words }: CoverageProps) {
  return (
    <>
      <Move pose={(t) => ({ y: -0.35, z: -0.25, size: onMap(t) })}>
        <Slab size={[6.6, 4.1, 0.12]} round={0.22} tone="lane" />
      </Move>
      <Move pose={(t) => ({ x: -2.4, y: 2.3, size: onMap(t) })}>
        <OutOf value={onAirAt} whole={words.of} digits={3} />
      </Move>
      <Move pose={(t) => ({ x: 2.35, y: 2.25, size: onMap(t) })}>
        <Chip
          states={[
            { text: words.date, tone: "warn" },
            { text: words.date, tone: "good" },
          ]}
          now={(t) => (t > 5.5 ? 1 : 0)}
          size={0.16}
        />
      </Move>
      <Move pose={(t) => ({ x: 0.9, y: -1.35, z: 0.9, size: span(t, 5.52, 5.64) })}>
        <Plate
          wide={3.7}
          tall={0.86}
          deep={0.16}
          title={words.proof.name}
          note={words.proof.note}
          mark={kinds.site}
          letters={0.19}
        />
        <Chip
          states={[{ text: words.proof.chip, tone: "good" }]}
          size={0.135}
          at={[0, -0.62, 0.1]}
        />
      </Move>
    </>
  );
}
