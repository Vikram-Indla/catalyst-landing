import type { Align } from "../kit/ink";
import type { Ink } from "../kit/palette";
import { Count } from "./count";
import { Label } from "./label";
import type { Point } from "./slab";

interface TallyProps {
  readonly value: (t: number) => number;
  readonly label: string;
  readonly size?: number | undefined;
  readonly align?: Align | undefined;
  readonly ink?: Ink | undefined;
  readonly at?: Point | undefined;
}

/** A large number and, under it, what it counts. */
export function Tally({
  value,
  label,
  size = 0.5,
  align = "center",
  ink = "soft",
  at = [0, 0, 0],
}: TallyProps) {
  return (
    <group position={at}>
      <Count value={value} size={size} align={align} />
      <Label text={label} size={0.135} ink={ink} align={align} at={[0, -size * 0.62 - 0.08, 0]} />
    </group>
  );
}
