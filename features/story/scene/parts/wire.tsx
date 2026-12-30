import { lerp } from "../../logic/easing";
import type { Tone } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { Line } from "./line";

interface WireProps {
  readonly from: readonly [number, number];
  readonly to: readonly [number, number];
  readonly drawn: (t: number) => number;
  readonly tone?: Tone | ((t: number) => Tone) | undefined;
  readonly thick?: number | undefined;
}

const bend = (k: number) => k * k * (3 - 2 * k);
const even = (k: number) => k;

/** A soft line from one thing to another, behind both, that draws itself from the first to the second. */
export function Wire({ from, to, drawn, tone = "mute", thick = 0.03 }: WireProps) {
  const { lead } = useSetting();
  const [[ax, ay], [bx, by]] = [from, to];
  const isSteep = Math.abs(by - ay) > Math.abs(bx - ax);
  const [alongX, alongY] = isSteep ? [bend, even] : [even, bend];
  return (
    <Line
      tone={tone}
      thick={thick}
      drawn={drawn}
      lay={(ribbon, _, share) => {
        ribbon.lay({
          x: (k) => lead * lerp(ax, bx, alongX(k)),
          y: (k) => lerp(ay, by, alongY(k)),
          to: share,
        });
      }}
    />
  );
}
