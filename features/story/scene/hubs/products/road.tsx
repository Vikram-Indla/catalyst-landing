import { nth, range } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { during, lerp, span } from "../../../logic/easing";
import { deliveredAt, room } from "../../../logic/hubs/products";
import { kinds } from "../../../logic/kinds";
import type { Tone } from "../../kit/palette";
import { useSetting } from "../../kit/setting";
import { Badge } from "../../parts/badge";
import { Chip } from "../../parts/chip";
import { Label } from "../../parts/label";
import { Line } from "../../parts/line";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Tally } from "../../parts/tally";
import { Tinted } from "../../parts/tinted";
import { Wire } from "../../parts/wire";
import type { HubSceneProps } from "../hub-stage";
import { heightAt, roadAt } from "../../../logic/hubs/course";

type RoadProps = Pick<HubSceneProps<"products">, "words">;

interface StopProps extends RoadProps {
  readonly place: number;
}

const across = (k: number) => lerp(-3.3, 3.3, k);

const toneAt = (place: number, t: number): Tone => {
  if (place < room && t > deliveredAt(place)) return "green";
  return place === room && t < 4.2 ? "dim" : "blue";
};

function Stop({ place, words }: StopProps) {
  const { x, y, card } = roadAt(place);
  const isUp = card > y;
  const from = 3.2 + place * 0.06;
  const isUsed = (t: number) => place < room || t > 4.3;
  return (
    <>
      <Wire
        from={[x, y]}
        to={[x, card]}
        tone={(t) => toneAt(place, t)}
        drawn={(t) => (isUsed(t) ? span(t, from, from + 0.2) : 0)}
      />
      <Move pose={(t) => ({ x, y, z: 0.12, size: span(t, from, from + 0.2) })}>
        <Tinted size={[0.36, 0.36, 0.2]} round={0.2} tone={(t) => toneAt(place, t)} />
        <Label
          text={nth(words.quarters, place)}
          size={0.14}
          weight={600}
          align="center"
          at={[0, isUp ? -0.38 : 0.38, 0.05]}
        />
      </Move>
      <Move pose={(t) => ({ x, y: card + (isUp ? 0.48 : -0.48), z: 0.2, size: span(t, 5, 5.05) })}>
        <Chip
          states={[
            { text: nth(words.results, Math.min(place, room - 1)), tone: "good" },
            { text: words.next, tone: "info" },
          ]}
          now={(t) => (place === room ? 1 : t > deliveredAt(place) ? 0 : -1)}
          size={0.105}
        />
      </Move>
    </>
  );
}

/** The year as one road with its places, the law that takes one of them, and what has been delivered. */
export function Road({ words }: RoadProps) {
  const { lead } = useSetting();
  const law = roadAt(1);
  return (
    <>
      <Line
        steps={80}
        thick={0.16}
        z={0.02}
        tone="frame"
        drawn={(t) => span(t, 3.02, 3.4)}
        lay={(ribbon, _, share) =>
          ribbon.lay({ x: (k) => lead * across(k), y: (k) => heightAt(across(k)), to: share })
        }
      />
      {range(room + 1).map((place) => (
        <Stop key={place} place={place} words={words} />
      ))}
      <Move
        pose={(t) => ({
          x: law.x,
          y: along(t, 3.6, [4.12, law.card]),
          z: along(t, 1.4, [4.2, 0.16]),
          size: span(t, 4.06, 4.2) * 0.96,
        })}
      >
        <Plate
          wide={2.02}
          tall={0.52}
          title={words.law}
          note={words.lawBy}
          mark={kinds.urgent}
          letters={0.135}
        />
        <Move pose={(t) => ({ x: -0.693, z: 0.12, size: t > deliveredAt(1) ? 1 : 0 })}>
          <Badge mark={kinds.done} size={0.285} />
        </Move>
        <Move pose={(t) => ({ y: -0.44, z: 0.1, size: during(t, 4.4, 4.92) })}>
          <Chip states={[{ text: words.fresh, tone: "warn" }]} size={0.12} />
        </Move>
      </Move>
      <Move pose={(t) => ({ y: 2.6, size: during(t, 5.05, 7) })}>
        <Tally
          value={(t) => range(room).filter((place) => t > deliveredAt(place)).length}
          label={words.kept}
        />
      </Move>
    </>
  );
}
