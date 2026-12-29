import type { Group } from "three";

import { nth } from "@/shared/functions/list/list";

import { lerp, span } from "../../logic/easing";
import { ideaLift, ideaRow, ideaX, rowY, scoreGrown, scores } from "../../logic/ideas";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";
import { Count } from "../parts/count";
import { Fill } from "../parts/fill";
import { Label } from "../parts/label";
import { Slab } from "../parts/slab";

interface ScoreProps {
  readonly n: number;
  readonly waiting: string | undefined;
}

interface WaitingProps {
  readonly name: string;
}

function Waiting({ name }: WaitingProps) {
  const { lead, start, isNarrow } = useSetting();
  return (
    <group position={[ideaX * lead, 0, -0.02]}>
      <Slab size={[1.92, 0.56, 0.1]} round={0.1} />
      <Slab size={[0.06, 0.34, 0.02]} tone="dim" at={[-lead * 0.84, 0, 0.055]} />
      <Label
        text={name}
        size={isNarrow ? 0.118 : 0.099}
        weight={600}
        align={start}
        at={[-lead * 0.77, 0, 0.056]}
      />
    </group>
  );
}

/** One idea's score as a bar that grows from its card. The two ideas that wait bring their own card. */
export function Score({ n, waiting }: ScoreProps) {
  const { lead, start } = useSetting();
  const score = nth(scores, n);
  const long = (score / 100) * 3.5;
  const isWaiting = waiting !== undefined;
  const row = useAct<Group>((group, t) => {
    const arrived = isWaiting ? span(t, 2.04, 2.24) : 1;
    const left = isWaiting ? span(t, 2.84, 2.98) : 0;
    group.visible = (isWaiting ? arrived * (1 - left) : scoreGrown(n, t)) > 0.01;
    group.position.set(0, lerp(1.9, rowY(ideaRow(n, t)), arrived) - left * 0.9, ideaLift(n, t));
  });
  const figure = useAct<Group>((group, t) => {
    const grown = scoreGrown(n, t);
    group.visible = grown > 0.05;
    group.position.x = lead * (-1 + long * grown + 0.12);
  });
  return (
    <group ref={row} visible={false}>
      {isWaiting ? <Waiting name={waiting} /> : null}
      <Fill
        size={[long, 0.26, 0.12]}
        tone={isWaiting ? "dim" : "blue"}
        share={(t) => scoreGrown(n, t)}
        at={[lead * (-1 + long / 2), 0, 0]}
      />
      <group ref={figure}>
        <Count value={(t) => score * scoreGrown(n, t)} size={0.13} align={start} />
      </group>
    </group>
  );
}
