import { during, span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { useSetting } from "../../kit/setting";
import { Badge } from "../../parts/badge";
import { Chip } from "../../parts/chip";
import { Glyph } from "../../parts/glyph";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Person } from "../../parts/person";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Wire } from "../../parts/wire";
import type { HubSceneProps } from "../hub-stage";

type OneTaskProps = Pick<HubSceneProps<"tasks">, "words">;

function Check({ n, text }: { readonly n: number; readonly text: string }) {
  const { lead, start } = useSetting();
  const from = 3.36 + n * 0.09;
  return (
    <group position={[0, -0.02 - n * 0.44, 0.1]}>
      <Slab size={[0.28, 0.28, 0.05]} round={0.08} tone="frame" at={[-lead * 2.3, 0, 0]} />
      <Move pose={(t) => ({ x: -2.3, z: 0.03, size: n < 3 ? span(t, from, from + 0.1) : 0 })}>
        <Slab size={[0.28, 0.28, 0.05]} round={0.08} tone="green" />
        <Glyph icon="check-mark" size={0.18} ink="on-tone" at={[0, 0, 0.03]} />
      </Move>
      <Label text={text} size={0.17} align={start} at={[-lead * 1.95, 0, 0]} />
    </group>
  );
}

/** One task opened: its date, its owner, its small steps, and the work it belongs to. */
export function OneTask({ words }: OneTaskProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Move pose={(t) => ({ y: 0.55, size: during(t, 3.04, 3.94) })}>
        <Slab size={[5.6, 3.5, 0.16]} round={0.2} />
        <Badge mark={kinds.task} size={0.4} at={[-lead * 2.24, 1.28, 0.1]} />
        <Label
          text={words.task}
          size={0.23}
          weight={650}
          align={start}
          at={[-lead * 1.9, 1.28, 0.1]}
        />
        <Chip
          states={[{ text: words.due, tone: "warn" }]}
          size={0.145}
          align={start}
          at={[-lead * 2.44, 0.68, 0.1]}
        />
        <Chip
          states={[{ text: words.state, tone: "info" }]}
          size={0.145}
          align={start}
          at={[-lead * 0.5, 0.68, 0.1]}
        />
        <Move pose={() => ({ x: 2.1, y: 0.95, z: 0.12 })}>
          <Person name={words.owner} tone="blue" />
        </Move>
        {words.checks.map((text, n) => (
          <Check key={text} n={n} text={text} />
        ))}
      </Move>
      <Wire
        from={[0, -1.1]}
        to={[0, -1.85]}
        drawn={(t) => span(t, 3.3, 3.44) * (1 - span(t, 3.92, 4))}
      />
      <Move pose={(t) => ({ y: -2.12, size: during(t, 3.36, 3.94) })}>
        <Plate wide={5.6} tall={0.62} title={words.linked} mark={kinds.project} letters={0.16} />
      </Move>
    </>
  );
}
