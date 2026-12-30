import { useRef } from "react";
import { type Group, MeshBasicMaterial } from "three";

import { arc } from "../../logic/easing";
import { type Align, shiftOf } from "../kit/ink";
import { colourOf, type StatusTone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import { Label } from "./label";
import { type Point, Slab } from "./slab";

/** One status a chip can show. */
export interface ChipState {
  readonly text: string;
  readonly tone: StatusTone;
}

interface ChipProps {
  readonly states: readonly ChipState[];
  readonly now?: ((t: number) => number) | undefined;
  readonly at?: Point | undefined;
  readonly size?: number | undefined;
  readonly align?: Align | undefined;
}

const fills: Readonly<Record<StatusTone, () => MeshBasicMaterial>> = {
  good: () => new MeshBasicMaterial({ color: colourOf("status-good") }),
  info: () => new MeshBasicMaterial({ color: colourOf("status-info") }),
  bad: () => new MeshBasicMaterial({ color: colourOf("status-bad") }),
  warn: () => new MeshBasicMaterial({ color: colourOf("status-warn") }),
  idle: () => new MeshBasicMaterial({ color: colourOf("status-idle") }),
};

interface LozengeProps {
  readonly state: ChipState;
  readonly size: number;
  readonly align: Align;
}

function Lozenge({ state: { text, tone }, size, align }: LozengeProps) {
  const { isRtl } = useSetting();
  const fill = useMade(fills[tone]);
  const wide = Math.max(4.6, text.length * (isRtl ? 0.68 : 0.8) + 1.5) * size;
  return (
    <group position={[shiftOf(align, wide), 0, 0]}>
      <Slab size={[Math.round(wide * 100) / 100, size * 2.1, 0.03]} round={0.04} material={fill} />
      <Label text={text} size={size} weight={650} ink="on-tone" align="center" at={[0, 0, 0.018]} />
    </group>
  );
}

const first = () => 0;

/** A status as a small solid lozenge, which gives a little push when it changes. `now` below 0 hides it. */
export function Chip({
  states,
  now = first,
  at = [0, 0, 0],
  size = 0.078,
  align = "center",
}: ChipProps) {
  const shown = useRef(-1);
  const pushedAt = useRef(-1);
  const chip = useAct<Group>((group, t, seconds) => {
    const next = now(t);
    if (next !== shown.current) {
      if (shown.current >= 0 && next >= 0) pushedAt.current = seconds;
      shown.current = next;
    }
    group.children.forEach((child, index) => {
      child.visible = index === next;
    });
    const push = Math.min(1, (seconds - pushedAt.current) * 3);
    group.scale.setScalar(seconds > 0 ? 1 + arc(push) * 0.18 : 1);
  });
  return (
    <group ref={chip} position={at}>
      {states.map((state) => (
        <Lozenge key={[state.text, state.tone].join()} state={state} size={size} align={align} />
      ))}
    </group>
  );
}
