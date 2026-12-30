import { nth } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { answer, typedAt } from "../../../logic/hubs/folio";
import { kinds } from "../../../logic/kinds";
import { useSetting } from "../../kit/setting";
import { Count } from "../../parts/count";
import { Glyph } from "../../parts/glyph";
import { Label } from "../../parts/label";
import { Move, type Pose } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type QuestionProps = Pick<HubSceneProps<"folio">, "words">;

const loose: readonly Pose[] = [
  { x: -1.35, y: 2.2, z: -0.3, tilt: 0.1 },
  { x: 1.3, y: 1.6, z: -0.1, tilt: -0.08 },
  { x: -1.35, y: -1.3, z: -0.2, tilt: -0.07 },
  { x: 1.3, y: -1.85, z: -0.3, tilt: 0.09 },
  { x: -0.9, y: -2.45, z: 0, tilt: 0.04 },
];

function Found({
  n,
  name,
  note,
}: {
  readonly n: number;
  readonly name: string;
  readonly note: string;
}) {
  const isAnswer = n === answer;
  const { x = 0, y = 0, z = 0, tilt = 0 } = nth(loose, n);
  const place = isAnswer ? 0 : n < answer ? n + 1 : n;
  const isShown = (t: number) => (isAnswer ? 1 - span(t, 1.98, 2.14) : 1 - span(t, 1.94, 2.06));
  return (
    <Move
      pose={(t, seconds) => {
        const free = 1 - span(t, 1.04 + n * 0.02, 1.4 + n * 0.02);
        const top = isAnswer ? 0.72 : 0.62 - place * 0.72;
        return {
          x: along(t, x, [1.04, 0]),
          y: along(t, y, [1.04, top]) + Math.sin(seconds * 0.7 + n * 2) * 0.06 * free,
          z: along(t, z, [1.04, 0], [1.4, isAnswer ? 0.4 : 0]),
          tilt: tilt * free,
          size: along(t, 0.62, [1.04, 1]) * isShown(t) * (isAnswer ? 1 : along(t, 1, [1.4, 0.94])),
        };
      }}
    >
      <Plate
        wide={5.4}
        tall={isAnswer ? 0.86 : 0.56}
        title={name}
        note={isAnswer ? note : undefined}
        mark={kinds.page}
        letters={0.18}
        tone={isAnswer ? "board" : "tile"}
      />
    </Move>
  );
}

/** The question nobody can answer, the pages the team has written, and the one that has the reason. */
export function Question({ words }: QuestionProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Move
        pose={(t, seconds) => ({
          y: 0.25 + Math.sin(seconds * 0.8) * 0.05,
          z: 0.7,
          size: during(t, -1, 0.94) * 1.05,
        })}
      >
        <Slab size={[5.7, 1.1, 0.2]} round={0.3} tone="blue" />
        <Label
          text={words.query}
          size={0.27}
          weight={600}
          ink="on-blue"
          align="center"
          at={[0, 0, 0.12]}
        />
        <Move pose={() => ({ x: -2.1, y: -0.62, z: -0.02, tilt: 0.78 })}>
          <Slab size={[0.42, 0.42, 0.16]} round={0.08} tone="blue" />
        </Move>
      </Move>
      <Move pose={(t) => ({ y: 2, z: 0.2, size: during(t, 1.02, 1.94) })}>
        <Slab size={[5.7, 0.74, 0.14]} round={0.2} />
        <Move pose={() => ({ x: -2.5, z: 0.09 })}>
          <Glyph icon="search" size={0.3} ink="soft" />
        </Move>
        <Count
          value={(t) => typedAt(words.query, t)}
          size={0.2}
          align={start}
          at={[-lead * 2.2, 0, 0.09]}
        />
      </Move>
      {words.pages.map((name, n) => (
        <Found key={name} n={n} name={name} note={words.answer} />
      ))}
    </>
  );
}
