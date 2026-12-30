import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { room, scores } from "../../../logic/hubs/products";
import { useSetting } from "../../kit/setting";
import { Fill } from "../../parts/fill";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type OrderProps = Pick<HubSceneProps<"products">, "words">;

const long = 3.4;

/** Each request's score beside it, with the line above which there is room. */
export function Order({ words }: OrderProps) {
  const { lead, start, end } = useSetting();
  return (
    <Move pose={(t) => ({ size: during(t, 2.12, 2.92) })}>
      {scores.map((score, n) => (
        <group key={score} position={[lead * 0.72, 2.4 - n * 0.52 - (n >= room ? 0.42 : 0), 0]}>
          <Fill
            size={[long, 0.2, 0.14]}
            tone={n < room ? "green" : "dim"}
            share={(t) => (score / 100) * span(t, 2.25 + n * 0.03, 2.5 + n * 0.03)}
          />
          <Label
            text={String(nth(scores, n))}
            size={0.17}
            weight={650}
            align={end}
            at={[lead * 2.3, 0, 0.05]}
          />
        </group>
      ))}
      <group position={[0, 0.36, 0]}>
        <Slab size={[6.3, 0.04, 0.05]} tone="blue" />
        <Label
          text={words.line}
          size={0.14}
          weight={600}
          align={start}
          at={[-lead * 3.1, -0.15, 0.05]}
        />
      </group>
    </Move>
  );
}
