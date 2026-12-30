import { nth } from "@/shared/functions/list/list";

import { during, span } from "../../../logic/easing";
import { cover } from "../../../logic/hubs/tests";
import { useSetting } from "../../kit/setting";
import { Chip } from "../../parts/chip";
import { Fill } from "../../parts/fill";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import type { HubSceneProps } from "../hub-stage";

type CoverageProps = Pick<HubSceneProps<"tests">, "words">;

const long = 2.7;

interface RequirementProps {
  readonly n: number;
  readonly name: string;
  readonly none: string;
}

function Covered({ count, from }: { readonly count: number; readonly from: number }) {
  const { lead, end } = useSetting();
  return (
    <group position={[lead * 1, 0, 0.08]}>
      <Slab size={[long, 0.16, 0.03]} tone="frame" />
      <Fill
        size={[long, 0.16, 0.08]}
        tone="green"
        share={(t) => (count / 30) * span(t, from + 0.1, from + 0.32)}
      />
      <Label
        text={String(count)}
        size={0.19}
        weight={650}
        align={end}
        at={[lead * 1.95, 0, 0.02]}
      />
    </group>
  );
}

function Requirement({ n, name, none }: RequirementProps) {
  const { lead, start } = useSetting();
  const count = nth(cover, n);
  const isBare = count === 0;
  const from = 4.1 + n * 0.06;
  return (
    <Move
      pose={(t, seconds) => ({
        y: 1.95 - n * 0.98,
        z: isBare ? span(t, 4.45, 4.6) * (0.5 + Math.sin(seconds * 2) * 0.05) : 0,
        size: span(t, from, from + 0.16),
      })}
    >
      <Slab size={[6.3, 0.78, 0.12]} round={0.14} />
      <Label text={name} size={0.175} weight={600} align={start} at={[-lead * 2.95, 0, 0.08]} />
      {isBare ? (
        <Move pose={() => ({ x: 2.05, z: 0.08 })}>
          <Chip states={[{ text: none, tone: "bad" }]} size={0.15} />
        </Move>
      ) : (
        <Covered count={count} from={from} />
      )}
    </Move>
  );
}

/** Each requirement beside the checks that cover it, with the one that has none in plain sight. */
export function Coverage({ words }: CoverageProps) {
  return (
    <Move pose={(t) => ({ size: during(t, 4.02, 4.94) })}>
      {words.requirements.map((name, n) => (
        <Requirement key={name} n={n} name={name} none={words.none} />
      ))}
    </Move>
  );
}
