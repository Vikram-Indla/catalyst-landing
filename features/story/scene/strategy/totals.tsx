import type { Group } from "three";

import { span } from "../../logic/easing";
import { countOf, healths } from "../../logic/strategy";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { unfold, useAct } from "../kit/use-act";
import { Count } from "../parts/count";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { looks } from "../parts/looks";

/** How many of the eight cards stand in each way. The figures count up as the cards find their places. */
export function Totals() {
  const { lead, start } = useSetting();
  const words = useWords();
  const row = useAct<Group>((group, t) => {
    unfold(group, span(t, 1, 1.25) * (1 - span(t, 1.84, 1.96)));
  });
  return (
    <group ref={row} position={[0, 2.5, 0]} visible={false}>
      {healths.map((health, index) => (
        <group key={health} position={[lead * (index - 1) * 2.2, 0, 0]}>
          <Slab size={[2.06, 0.66, 0.1]} round={0.12} />
          <Slab size={[0.05, 0.4, 0.02]} tone={looks[health].line} at={[-lead * 0.92, 0, 0.055]} />
          <Count
            value={(t) => countOf(health, t)}
            size={0.21}
            align={start}
            at={[-lead * 0.8, 0, 0.056]}
          />
          <Label
            text={words.story.scene.status[health]}
            size={0.105}
            ink="soft"
            align={start}
            at={[-lead * 0.42, -0.02, 0.056]}
          />
        </group>
      ))}
    </group>
  );
}
