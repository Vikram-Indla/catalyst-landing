import type { Group } from "three";

import { span } from "../../logic/easing";
import { countOf, healths } from "../../logic/measures";
import { useSetting } from "../kit/setting";
import { unfold, useAct } from "../kit/use-act";
import { Count } from "../parts/count";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { looks } from "./looks";

/** How many of the nine stand in each way. The figures count up as the cards find their places. */
export function Totals() {
  const { lead, start, isNarrow, words } = useSetting();
  const row = useAct<Group>((group, t) => {
    unfold(group, span(t, 1, 1.25) * (1 - span(t, 1.72, 1.86)));
  });
  return (
    <group ref={row} position={[0, isNarrow ? 3.45 : 2.42, 0]} visible={false}>
      {healths.map((health, index) => (
        <group key={health} position={[lead * (index - 1.5) * 1.64, 0, 0]}>
          <Slab size={[1.52, 0.68, 0.1]} round={0.12} />
          <Slab size={[0.05, 0.4, 0.02]} tone={looks[health].line} at={[-lead * 0.7, 0, 0.055]} />
          <Count
            value={(t) => countOf(health, t)}
            size={0.21}
            align={start}
            at={[-lead * 0.64, 0, 0.056]}
          />
          <Label
            text={words.story.scene.status[health]}
            size={0.088}
            ink="soft"
            align={start}
            at={[-lead * 0.3, -0.02, 0.056]}
          />
        </group>
      ))}
    </group>
  );
}
