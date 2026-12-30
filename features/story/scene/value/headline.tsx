import { countedAt, isCheckedAt, targets } from "../../logic/value";
import type { Group } from "three";

import { span } from "../../logic/easing";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { unfold, useAct } from "../kit/use-act";
import { Count } from "../parts/count";
import { Label } from "../parts/label";
import { Show } from "../parts/show";
import { Slab } from "../parts/slab";

const promised = targets.reduce((sum, target) => sum + target, 0);

/** The total as it is claimed, then as it is confirmed, beside what was promised. */
export function Headline() {
  const { lead, start, end } = useSetting();
  const words = useWords();
  const { claimed, counted } = words.story.scene;
  const bar = useAct<Group>((group, t) => {
    unfold(group, span(t, 4.68, 4.86));
  });
  return (
    <group ref={bar} position={[0, 1.18, 0]} visible={false}>
      <Slab size={[6.4, 0.74, 0.1]} round={0.14} />
      <Count value={countedAt} size={0.32} align={start} at={[-lead * 3, 0, 0.06]} />
      <Count
        value={(t) => (isCheckedAt(t) ? counted : claimed)}
        size={0.135}
        ink="soft"
        align={start}
        at={[-lead * 2.4, -0.02, 0.06]}
      />
      <Show from={5.98} to={7}>
        <Label
          text={`${words.opening.screen.target} ${String(promised)}`}
          size={0.135}
          weight={600}
          align={end}
          at={[lead * 3, -0.02, 0.06]}
        />
      </Show>
    </group>
  );
}
