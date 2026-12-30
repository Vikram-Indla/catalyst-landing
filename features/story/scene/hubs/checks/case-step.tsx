import { span } from "../../../logic/easing";
import { useSetting } from "../../kit/setting";
import { Glyph } from "../../parts/glyph";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";

interface CaseStepProps {
  readonly n: number;
  readonly text: string;
}

/** One step of the failed check, with a tick, or with a cross on the last. */
export function CaseStep({ n, text }: CaseStepProps) {
  const { lead, start } = useSetting();
  const isBad = n === 2;
  const from = 1.2 + n * 0.09;
  return (
    <Move pose={(t) => ({ y: 0.42 - n * 0.52, z: 0.1, size: span(t, from, from + 0.14) })}>
      <Slab size={[5, 0.44, 0.06]} round={0.08} tone="tile" />
      <group position={[-lead * 2.24, 0, 0.05]}>
        <Slab size={[0.27, 0.27, 0.05]} round={0.1} tone={isBad ? "red" : "green"} />
        <Glyph
          icon={isBad ? "cross" : "check-mark"}
          size={0.17}
          ink={isBad ? "on-badge" : "on-tone"}
          at={[0, 0, 0.03]}
        />
      </group>
      <Label text={text} size={0.16} align={start} at={[-lead * 1.92, 0, 0.05]} />
    </Move>
  );
}
