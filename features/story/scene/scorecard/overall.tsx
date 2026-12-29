import type { Group } from "three";

import { span } from "../../logic/easing";
import { overallAt } from "../../logic/scorecard";
import { useSetting } from "../kit/setting";
import { unfold, useAct } from "../kit/use-act";
import { Count } from "../parts/count";
import { Label } from "../parts/label";

/** The overall score, in the middle of the ring. */
export function Overall() {
  const { words } = useSetting();
  const figure = useAct<Group>((group, t) => {
    unfold(group, span(t, 7.56, 7.72));
  });
  return (
    <group ref={figure} visible={false}>
      <Count value={overallAt} size={0.56} align="center" at={[0, 0.1, 0.1]} />
      <Label
        text={words.story.scene.overall}
        size={0.115}
        ink="soft"
        align="center"
        at={[0, -0.36, 0.1]}
      />
    </group>
  );
}
