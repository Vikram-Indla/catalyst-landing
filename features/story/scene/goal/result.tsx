import type { Group } from "three";

import { nth, range } from "@/shared/functions/list/list";

import { span } from "../../logic/easing";
import { days, monthGrown, targetDays } from "../../logic/result";
import { kinds } from "../../logic/kinds";
import { solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useWords } from "../kit/words";
import { useAct } from "../kit/use-act";
import { useColumn } from "../kit/use-column";
import { Label } from "../parts/label";
import { Move } from "../parts/move";
import { Plate } from "../parts/plate";
import { Slab } from "../parts/slab";

const high = 3;
const dashes = 30;

interface MonthProps {
  readonly month: number;
  readonly name: string;
}

function Month({ month, name }: MonthProps) {
  const column = useColumn(0.5, 0.36);
  const value = nth(days, month);
  const figure = useAct<Group>((group, t) => {
    const grown = monthGrown(month, t);
    const tall = Math.max(0.03, (value / nth(days, 0)) * high * grown);
    column.stretchTo(tall);
    group.position.y = tall + 0.2;
    group.visible = grown > 0.4;
  });
  return (
    <group>
      <mesh geometry={column.geometry} material={solid(value <= targetDays ? "green" : "blue")} />
      <group ref={figure} position={[0, 0, 0.19]}>
        <Label text={String(value)} size={0.155} weight={650} align="center" />
      </group>
      <Label text={name} size={0.1} ink="soft" align="center" at={[0, -0.22, 0.19]} />
    </group>
  );
}

function Target() {
  const { lead } = useSetting();
  const line = useAct<Group>((group, t) => {
    const drawn = span(t, 10, 10.3) * dashes;
    group.children.forEach((dash, index) => {
      dash.visible = index < drawn;
    });
  });
  return (
    <group ref={line} position={[0, (targetDays / nth(days, 0)) * high, 0.22]}>
      {range(dashes).map((dash) => (
        <Slab
          key={dash}
          size={[0.13, 0.034, 0.02]}
          tone="green"
          at={[lead * (-3 + dash * 0.207), 0, 0]}
        />
      ))}
    </group>
  );
}

function Outcomes() {
  return useWords().story.scene.outcomes.map(({ name, value }, n) => (
    <Move
      key={name}
      pose={(t) => ({
        x: 0.55 + n * 1.95,
        y: 2.95 - n * 0.02,
        z: 0.3,
        size: span(t, 10.35 + n * 0.1, 10.55 + n * 0.1),
      })}
    >
      <Plate wide={1.85} tall={0.62} title={value} note={name} mark={kinds.done} letters={0.115} />
    </Move>
  ));
}

/** The result: the goal's days, month by month, down to the target, beside what became of the other promises. */
export function Result() {
  const { lead } = useSetting();
  const words = useWords();
  const chart = useAct<Group>((group, t) => {
    group.visible = t > 9.98;
  });
  return (
    <group ref={chart} position={[0, -2.75, 0]} visible={false}>
      {words.opening.screen.months.map((name, month) => (
        <group key={name} position={[lead * (month - 3.5) * 0.78, 0, 0]}>
          <Month month={month} name={name} />
        </group>
      ))}
      <Target />
      <Outcomes />
    </group>
  );
}
