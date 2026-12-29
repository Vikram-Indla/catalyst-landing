import { lerp, span } from "../../logic/easing";
import { hubsAcross, hubSpot, risenAt } from "../../logic/everyday";
import { useSetting } from "../kit/setting";
import { Line } from "../parts/line";

interface TieProps {
  readonly n: number;
}

/** The line that ties hub `n` to the goal, or to the hub above it. */
export function Tie({ n }: TieProps) {
  const { lead } = useSetting();
  const { x, y } = hubSpot(n);
  const isFirst = n < hubsAcross;
  const top = isFirst ? 1.9 : hubSpot(n - hubsAcross).y - 0.7;
  const from = isFirst ? x * 0.7 : x;
  return (
    <Line
      tone="sky"
      drawn={(t) => risenAt(n, t)}
      lay={(ribbon, _, drawn) => {
        ribbon.lay({
          x: (k) => lead * lerp(from, x, span(k, 0.25, 0.9)),
          y: (k) => lerp(top, y + 0.7, k),
          to: drawn,
        });
      }}
    />
  );
}
