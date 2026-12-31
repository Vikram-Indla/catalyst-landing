import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { agencies, behind, cardAt, daysAt, rowAt } from "../../../logic/sectors/government";
import type { HubSceneProps } from "../../hubs/hub-stage";
import { Chip } from "../../parts/chip";
import { Count } from "../../parts/count";
import { Fill } from "../../parts/fill";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Tally } from "../../parts/tally";

type ReportsProps = Pick<HubSceneProps<"government">, "words">;

const marks = [kinds.page, kinds.asked, kinds.task, kinds.idea, kinds.roadmap] as const;

function Row({ n, words }: ReportsProps & { readonly n: number }) {
  const { first } = nth(agencies, n);
  const isBehind = n === behind;
  const from = 1.22 + n * 0.035;
  return (
    <Move pose={(t) => ({ y: rowAt(n), z: 0.04, size: during(t, from, 1.94) })}>
      <Move pose={() => ({ x: 0.5 })}>
        <Slab size={[2.2, 0.18, 0.05]} tone="frame" at={[0, -0.14, 0]} />
        <Fill
          size={[2.2, 0.18, 0.1]}
          tone={isBehind ? "red" : "green"}
          share={(t) => (first / 100) * span(t, from + 0.05, from + 0.28)}
          at={[0, -0.14, 0]}
        />
        <Count
          value={(t) => first * span(t, from + 0.05, from + 0.28)}
          size={0.21}
          align="center"
          at={[0, 0.15, 0.05]}
        />
      </Move>
      <Move pose={() => ({ x: 2.6 })}>
        <Chip
          states={[
            isBehind ? { text: words.behind, tone: "bad" } : { text: words.onTrack, tone: "good" },
          ]}
          size={0.135}
        />
      </Move>
    </Move>
  );
}

/** Five reports in five formats, thrown about, which become one table that can be read. */
export function Reports({ words }: ReportsProps) {
  return (
    <>
      {words.agencies.map((name, n) => (
        <Move
          key={name}
          pose={(t, seconds) => ({
            ...cardAt(n, t),
            y: cardAt(n, t).y + Math.sin(seconds * 0.8 + n) * 0.04 * (1 - span(t, 0.9, 1.1)),
            z: 0.1 + n * 0.08 * (1 - span(t, 0.9, 1.2)),
            size: 1 - span(t, 1.94, 2.1),
          })}
        >
          <Plate
            wide={2.5}
            tall={0.76}
            title={name}
            note={nth(words.formats, n)}
            mark={nth(marks, n)}
            letters={0.17}
          />
        </Move>
      ))}
      {words.agencies.map((name, n) => (
        <Row key={name} n={n} words={words} />
      ))}
      <Move pose={(t) => ({ y: -1.5, size: 1 - span(t, 0.9, 1.02) })}>
        <Tally value={daysAt} label={words.days} size={0.9} />
      </Move>
    </>
  );
}
