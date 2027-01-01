import { nth, range } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { joined, votes, votesAt } from "../../../logic/hubs/ideas";
import { kinds } from "../../../logic/kinds";
import type { Tone } from "../../kit/palette";
import { Chip } from "../../parts/chip";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Tally } from "../../parts/tally";
import type { HubSceneProps } from "../hub-stage";

type VotesProps = Pick<HubSceneProps<"ideas">, "words">;

const tones: readonly Tone[] = ["red", "amber", "sky"];

function Heap({ n, name }: { readonly n: number; readonly name: string }) {
  const count = nth(votes, n);
  return (
    <Move pose={(t) => ({ x: (n - 1) * 2.05, y: -2.05, size: during(t, 1.06, 1.94) })}>
      <Slab size={[1.7, 0.06, 0.6]} tone="frame" />
      {range(count).map((vote) => (
        <Move
          key={vote}
          pose={(t) => {
            const from = 1.12 + (vote / 21) * 0.3;
            const row = Math.floor(vote / 3);
            return {
              x: ((vote % 3) - 1) * 0.44,
              y: along(t, 1.4 + row * 0.34, [from, 0.22 + row * 0.34]),
              z: 0.05,
              size: span(t, from, from + 0.12),
            };
          }}
        >
          <Slab size={[0.38, 0.28, 0.24]} round={0.12} tone={nth(tones, n)} />
        </Move>
      ))}
      <Label text={name} size={0.15} ink="soft" align="center" at={[0, -0.26, 0.2]} />
      <Label
        text={String(count)}
        size={0.24}
        weight={650}
        align="center"
        at={[0, Math.ceil(count / 3) * 0.34 + 0.34, 0.1]}
      />
    </Move>
  );
}

function Twin({
  n,
  name,
  by,
  merged,
}: {
  readonly n: number;
  readonly name: string;
  readonly by: string;
  readonly merged: string;
}) {
  const side = n === 0 ? -1 : 1;
  return (
    <Move
      pose={(t) => ({
        x: along(t, side * 1.95, [2.24 + n * 0.1, 0]),
        y: along(t, side * 1.1 - 0.9, [2.24 + n * 0.1, 0.75 - (n + 1) * 0.86]),
        z: 0.2 - n * 0.14,
        size: span(t, 2.02, 2.2) * (1 - span(t, 2.94, 3.06)),
        tilt: along(t, side * 0.12, [2.24 + n * 0.1, 0]),
      })}
    >
      <Plate
        wide={4.2}
        tall={0.95}
        title={name}
        note={by}
        mark={kinds.idea}
        letters={0.17}
        tone="tile"
      />
      <Chip
        states={[{ text: `+${String(nth(joined, n))}`, tone: "info" }]}
        now={(t) => (t < 2.3 + n * 0.1 ? 0 : -1)}
        size={0.15}
        at={[0, 0.62, 0.1]}
      />
      <Chip
        states={[{ text: merged, tone: "good" }]}
        now={(t) => (n === 1 && t > 2.6 ? 0 : -1)}
        size={0.14}
        at={[0, -0.68, 0.1]}
      />
    </Move>
  );
}

/** The people behind the idea: their votes by how much it matters to them, then those of the two repeats. */
export function Votes({ words }: VotesProps) {
  return (
    <>
      <Move
        pose={(t) => ({
          x: along(t, 2.45, [2.02, 0]),
          y: along(t, 2.05, [2.02, 2.2]),
          size: during(t, 1.08, 2.92),
        })}
      >
        <Tally value={votesAt} label={words.votes} size={0.62} />
      </Move>
      {words.weights.map((name, n) => (
        <Heap key={name} n={n} name={name} />
      ))}
      <Move
        pose={(t) => ({
          x: 2.12,
          y: 0.35,
          z: 0.3,
          size: span(t, 1.5, 1.62) * (1 - span(t, 1.94, 2.06)),
        })}
      >
        <Plate wide={2.5} tall={0.74} title={words.comment} note={words.commentBy} letters={0.15} />
      </Move>
      {words.twins.map((name, n) => (
        <Twin key={name} n={n} name={name} by={nth(words.twinsBy, n)} merged={words.merged} />
      ))}
    </>
  );
}
