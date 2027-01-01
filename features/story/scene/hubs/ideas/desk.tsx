import { nth, range } from "@/shared/functions/list/list";

import { span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { Badge } from "../../parts/badge";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type DeskProps = Pick<HubSceneProps<"ideas">, "words">;

const said: readonly (readonly [x: number, y: number])[] = [
  [-1.75, 2.15],
  [1.6, 2.5],
  [2.05, 1.3],
  [-2.05, -1.3],
  [1.95, -1.45],
  [-0.5, -2.35],
];

const askers = 12;

function Asker({ n }: { readonly n: number }) {
  const isOuter = n % 2 === 0;
  const [wide, tall] = isOuter ? [3.05, 2.35] : [2.35, 1.55];
  const angle = (n / askers) * Math.PI * 2;
  return (
    <Move
      pose={(t, seconds) => {
        const now = angle + seconds * 0.05 * (isOuter ? 1 : -1) + t * 0.5;
        const drawn = 1 - span(t, 0.66 + n * 0.008, 0.98 + n * 0.008);
        return {
          x: Math.cos(now) * wide * drawn,
          y: Math.sin(now) * tall * drawn,
          z: -0.1 + Math.sin(angle * 3) * 0.15,
          size: (isOuter ? 0.85 : 1.1) * drawn,
          tilt: Math.sin(seconds * 0.6 + n) * 0.12,
        };
      }}
    >
      <Badge mark={kinds.asked} size={0.42} />
    </Move>
  );
}

function Question({ n, text }: { readonly n: number; readonly text: string }) {
  const [x, y] = nth(said, n);
  return (
    <Move
      pose={(t, seconds) => {
        const left = 1 - span(t, 0.7 + n * 0.02, 0.98 + n * 0.02);
        return {
          x: x * left,
          y: (y + Math.sin(seconds * 0.9 + n * 1.3) * 0.08) * left,
          z: 0.3,
          size: left,
          tilt: Math.sin(seconds * 0.5 + n * 2) * 0.03,
        };
      }}
    >
      <Slab size={[2.5, 0.52, 0.14]} round={0.24} tone="sky" />
      <Label
        text={text}
        size={0.165}
        weight={600}
        ink="on-tone"
        align="center"
        room={2.2}
        at={[0, 0, 0.085]}
      />
    </Move>
  );
}

/** The same question, asked again and again around the one idea that would answer it. */
export function Desk({ words }: DeskProps) {
  return (
    <>
      {range(askers).map((n) => (
        <Asker key={n} n={n} />
      ))}
      {words.questions.map((text, n) => (
        <Question key={text} n={n} text={text} />
      ))}
    </>
  );
}
