import type { Group } from "three";

import { nth, range } from "@/shared/functions/list/list";

import { span } from "../../logic/easing";
import { millionSpot, reachOf, targets } from "../../logic/value";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { useAct } from "../kit/use-act";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { Standing } from "../parts/standing";

const dashes = 9;

interface BenefitProps {
  readonly n: number;
}

/** What stands under one pile, and the line its money has to reach. */
export function Benefit({ n }: BenefitProps) {
  const { lead } = useSetting();
  const words = useWords();
  const { benefits } = words.story.scene;
  const { x } = millionSpot({ benefit: n, level: 0 });
  const { y } = millionSpot({ benefit: n, level: nth(targets, n) });
  const line = useAct<Group>((group, t) => {
    const drawn = span(t, 5.96, 6.12) * dashes;
    group.children.forEach((dash, index) => {
      dash.visible = index < drawn;
    });
  });
  return (
    <group position={[x * lead, 0, 0]}>
      <Slab size={[1.9, 0.09, 1]} round={0.08} tone="frame" at={[0, -2.4, 0]} />
      <Label
        text={nth(benefits, n)}
        size={0.115}
        weight={600}
        align="center"
        at={[0, -2.64, 0.4]}
      />
      <Standing now={(t) => (t > 5.98 ? reachOf(n, t) : undefined)} at={[0, -2.92, 0.4]} />
      <group ref={line} position={[0, y - 0.16, 0.47]}>
        {range(dashes).map((dash) => (
          <Slab
            key={dash}
            size={[0.13, 0.034, 0.02]}
            tone="green"
            at={[lead * (dash - (dashes - 1) / 2) * 0.21, 0, 0]}
          />
        ))}
      </group>
    </group>
  );
}
