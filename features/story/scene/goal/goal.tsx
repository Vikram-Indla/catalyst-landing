import type { Group } from "three";

import { nth, range } from "@/shared/functions/list/list";

import { during } from "../../logic/easing";
import { cableDoneAt, goalNow, goals, spunAt } from "../../logic/goals";
import { goalAt, turnedAt } from "../../logic/strategy";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { unfold, useAct } from "../kit/use-act";
import { Count } from "../parts/count";
import { Fill } from "../parts/fill";
import { Label } from "../parts/label";
import { Move } from "../parts/move";
import { Slab } from "../parts/slab";
import { Standing } from "../parts/standing";

const track = 4.4;

function Progress() {
  const bar = useAct<Group>((group, t) => {
    unfold(group, during(t, 3.3, 4.6));
  });
  return (
    <group ref={bar} position={[0, -0.52, 0.085]}>
      <Slab size={[track, 0.09, 0.02]} tone="sky" />
      <Fill size={[track, 0.09, 0.03]} tone="paper" share={cableDoneAt} at={[0, 0, 0.008]} />
    </group>
  );
}

interface FaceProps {
  readonly n: number;
}

function Face({ n }: FaceProps) {
  const { lead, start, end } = useSetting();
  const words = useWords();
  const { title, unit, target } = nth(words.story.scene.goals, n);
  const { figure, standing } = nth(goals, n);
  const face = useAct<Group>((group, t) => {
    group.visible = goalNow(t) === n;
  });
  return (
    <group ref={face}>
      <Label
        text={title}
        size={0.17}
        weight={600}
        ink="on-blue"
        align={start}
        room={3.3}
        at={[-lead * 2.2, 0.42, 0.09]}
      />
      <Count
        value={figure}
        size={0.36}
        ink="on-blue"
        align={start}
        at={[-lead * 2.2, -0.08, 0.09]}
      />
      <Move pose={(t) => ({ x: figure(t) < 9.5 ? -1.75 : -1.42, y: -0.13, z: 0.09 })}>
        <Label text={unit} size={0.135} ink="on-blue" align={start} />
      </Move>
      <Label text={target} size={0.135} ink="on-blue" align={end} at={[lead * 2.2, -0.13, 0.09]} />
      <Standing now={standing} size={0.1} align={end} at={[lead * 2.2, 0.42, 0.1]} />
    </group>
  );
}

/** The goal: the one card that stays to the end of the story, and turns over when the story takes up another promise. */
export function Goal() {
  const { lead } = useSetting();
  const card = useAct<Group>((group, t) => {
    const { x, y, size } = goalAt(t);
    const turned = turnedAt(t);
    group.visible = turned > 0.5;
    group.position.set(x * lead, y, 0.1);
    group.scale.setScalar(size);
    group.rotation.x = (turned - 1 + 2 * spunAt(t)) * Math.PI;
  });
  return (
    <group ref={card} visible={false}>
      <Slab size={[5, 1.5, 0.16]} round={0.2} tone="blue" />
      {range(goals.length).map((n) => (
        <Face key={n} n={n} />
      ))}
      <Progress />
    </group>
  );
}
