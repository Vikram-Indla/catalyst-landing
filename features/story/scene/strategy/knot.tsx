import { span } from "../../logic/easing";
import { useSetting } from "../kit/setting";
import { Line } from "../parts/line";

function knotX(k: number, t: number): number {
  return Math.sin(k * 17 + t * 0.7) * 2.5 + Math.sin(k * 31) * 0.7;
}

function knotY(k: number, t: number): number {
  return 2.2 - k * 4.2 + Math.sin(k * 23 + t * 0.5) * 1.1;
}

/** The tangle between the files before Catalyst. It is grey, belongs to nothing, and is gone once they are in order. */
export function Knot() {
  const { isNarrow } = useSetting();
  return (
    <Line
      steps={180}
      z={-0.3}
      tone="dim"
      drawn={(t) => (isNarrow ? 0 : 1 - span(t, 0.84, 1.15))}
      lay={(ribbon, t, drawn) => {
        ribbon.lay({ x: (k) => knotX(k, t), y: (k) => knotY(k, t), to: drawn });
      }}
    />
  );
}
