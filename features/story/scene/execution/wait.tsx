import { lerp, ramp, span } from "../../logic/easing";
import { blocker, datesAt, fixedAt } from "../../logic/projects";
import { useSetting } from "../kit/setting";
import { Line } from "../parts/line";
import { acrossOf, rowOf } from "./places";

interface WaitProps {
  readonly n: number;
}

/** The line from the end of the project that is late to the start of project `n`, which waits for it. */
export function Wait({ n }: WaitProps) {
  const { lead } = useSetting();
  const [top, foot] = [rowOf(blocker) + 0.03, rowOf(n) + 0.03];
  return (
    <Line
      steps={60}
      thick={0.034}
      z={0.06}
      tone={(t) => (fixedAt(t) < 0.6 ? "red" : "mute")}
      drawn={(t) => span(t, 3.4, 3.64) * (1 - span(t, 4.3, 4.4))}
      lay={(ribbon, t, drawn) => {
        const from = acrossOf(datesAt(blocker, t)[1]) - 0.06;
        const to = acrossOf(datesAt(n, t)[0]) + 0.06;
        const bend = (from + to) / 2;
        ribbon.lay({
          x: (k) => lead * lerp(lerp(from, bend, ramp(k, 0, 0.1)), to, ramp(k, 0.9, 1)),
          y: (k) => lerp(top, foot, ramp(k, 0.1, 0.9)),
          to: drawn,
        });
      }}
    />
  );
}
