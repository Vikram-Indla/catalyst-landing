import type { Group } from "three";

import { span } from "../../logic/easing";
import { todayAt } from "../../logic/projects";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { unfold, useAct } from "../kit/use-act";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";
import { acrossOf } from "./places";

function Today() {
  const { lead } = useSetting();
  const words = useWords();
  const line = useAct<Group>((group, t) => {
    group.position.x = lead * acrossOf(todayAt(t));
  });
  return (
    <group ref={line} position={[0, -0.78, 0.2]}>
      <Slab size={[0.035, 3.75, 0.03]} tone="blue" />
      <Slab size={[0.66, 0.26, 0.05]} round={0.08} tone="blue" at={[0, -1.98, 0]} />
      <Label
        text={words.story.scene.today}
        size={0.082}
        weight={600}
        ink="on-blue"
        align="center"
        at={[0, -1.98, 0.03]}
      />
    </group>
  );
}

/** The one calendar: its months, and the line of today. */
export function Calendar() {
  const { lead } = useSetting();
  const words = useWords();
  const panel = useAct<Group>((group, t) => {
    unfold(group, span(t, 2.9, 3.16));
  });
  return (
    <group ref={panel} visible={false}>
      <Slab size={[6.8, 4.2, 0.08]} round={0.16} tone="lane" at={[0, -0.74, -0.16]} />
      {words.opening.screen.months.map((name, month) => (
        <group key={name} position={[lead * acrossOf(month), 0, 0]}>
          <Label text={name} size={0.084} ink="soft" align="center" at={[lead * 0.29, 1.16, 0]} />
          <Slab size={[0.012, 3.6, 0.01]} tone="dim" at={[0, -0.87, -0.11]} />
        </group>
      ))}
      <Today />
    </group>
  );
}
