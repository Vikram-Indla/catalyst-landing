import type { Group } from "three";

import { during } from "../../logic/easing";
import { goalAt, turnedAt } from "../../logic/measures";
import { doneAt } from "../../logic/pieces";
import { daysAt, targetDays } from "../../logic/result";
import { pieceCount } from "../../logic/steps";
import { useSetting } from "../kit/setting";
import { unfold, useAct } from "../kit/use-act";
import { Chip } from "../parts/chip";
import { Count } from "../parts/count";
import { Fill } from "../parts/fill";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";

const track = 4.4;

function standing(t: number): number {
  if (t > 10.5) return 2;
  return t > 6.84 ? 1 : 0;
}

function Progress() {
  const bar = useAct<Group>((group, t) => {
    unfold(group, during(t, 3.9, 9.98));
  });
  return (
    <group ref={bar} position={[0, -0.52, 0.085]}>
      <Slab size={[track, 0.09, 0.02]} tone="sky" />
      <Fill
        size={[track, 0.09, 0.03]}
        tone="paper"
        share={(t) => doneAt(t) / pieceCount}
        at={[0, 0, 0.008]}
      />
    </group>
  );
}

function Facts() {
  const { lead, start, end, words } = useSetting();
  const { goal, screen } = words.opening;
  return (
    <>
      <Label
        text={goal.title}
        size={0.17}
        weight={600}
        ink="on-blue"
        align={start}
        at={[-lead * 2.2, 0.42, 0.09]}
      />
      <Count
        value={daysAt}
        size={0.36}
        ink="on-blue"
        align={start}
        at={[-lead * 2.2, -0.08, 0.09]}
      />
      <Label
        text={goal.unit}
        size={0.135}
        ink="on-blue"
        align={start}
        at={[-lead * 1.42, -0.13, 0.09]}
      />
      <Label
        text={`${screen.target} ${String(targetDays)}`}
        size={0.135}
        ink="on-blue"
        align={end}
        at={[lead * 2.2, -0.13, 0.09]}
      />
    </>
  );
}

/** The goal: the one card that stays to the end of the story. */
export function Goal() {
  const { lead, end, isNarrow, words } = useSetting();
  const { status } = words.story.scene;
  const card = useAct<Group>((group, t) => {
    const { x, y, size } = goalAt(t, isNarrow);
    const turned = turnedAt(t);
    group.visible = turned > 0.5;
    group.position.set(x * lead, y, 0.1);
    group.scale.setScalar(size);
    group.rotation.x = (turned - 1) * Math.PI;
  });
  return (
    <group ref={card} visible={false}>
      <Slab size={[5, 1.5, 0.16]} round={0.2} tone="blue" />
      <Facts />
      <Chip
        states={[
          { text: status.off, tone: "bad" },
          { text: status.risk, tone: "warn" },
          { text: status.good, tone: "good" },
        ]}
        now={standing}
        size={0.1}
        align={end}
        at={[lead * 2.2, 0.42, 0.1]}
      />
      <Progress />
    </group>
  );
}
