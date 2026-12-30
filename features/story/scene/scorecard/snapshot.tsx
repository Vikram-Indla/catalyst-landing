import type { Group } from "three";

import { formatNumber } from "@catalyst/design-system";
import { nth } from "@/shared/functions/list/list";

import { lerp, span } from "../../logic/easing";
import { bandOf, overallOf, snapshots } from "../../logic/scorecard";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { useAct } from "../kit/use-act";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { bandTones } from "./bands";

interface SnapshotProps {
  readonly n: number;
}

/** One quarter's score, taken from the middle of the ring and set down where it stays. */
export function Snapshot({ n }: SnapshotProps) {
  const { lead, start, end } = useSetting();
  const words = useWords();
  const score = overallOf(n);
  const plate = useAct<Group>((group, t) => {
    const from = nth(snapshots, n);
    const k = span(t, from, from + 0.2);
    group.visible = k > 0.01;
    group.position.set(
      lead * lerp(0, (n - 1) * 2.2, k),
      lerp(-0.68, -2.76, k),
      0.3 * (1 - k) + 0.1,
    );
    group.scale.setScalar(Math.max(0.001, k));
  });
  return (
    <group ref={plate} visible={false}>
      <Slab size={[2.04, 0.5, 0.1]} round={0.12} />
      <Slab
        size={[0.05, 0.28, 0.02]}
        tone={nth(bandTones, bandOf(score))}
        at={[-lead * 0.9, 0, 0.056]}
      />
      <Label
        text={nth(words.story.scene.periods, n)}
        size={0.11}
        ink="soft"
        align={start}
        at={[-lead * 0.78, 0, 0.056]}
      />
      <Label
        text={formatNumber(score)}
        size={0.22}
        weight={650}
        align={end}
        at={[lead * 0.86, 0, 0.056]}
      />
    </group>
  );
}
