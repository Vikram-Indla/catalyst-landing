import { lerp } from "../../logic/easing";
import type { Tone } from "../kit/palette";
import { through } from "../kit/ribbon";
import { useSetting } from "../kit/setting";
import { Line } from "./line";
import { Move } from "./move";
import { Tinted } from "./tinted";

interface TrendProps {
  readonly heights: readonly number[];
  readonly wide: number;
  readonly drawn: (t: number) => number;
  readonly tone: (t: number) => Tone;
}

/** A chart's line, drawn from where the page starts to read, with a point at its end. Heights are in scene units. */
export function Trend({ heights, wide, drawn, tone }: TrendProps) {
  const { lead } = useSetting();
  const curve = through(heights);
  const heightAt = (k: number) => Math.max(Math.min(...heights), curve(k));
  const across = (k: number) => lerp(-wide / 2, wide / 2, k);
  return (
    <group>
      <Line
        steps={120}
        thick={0.06}
        z={0.08}
        tone={tone}
        drawn={drawn}
        lay={(ribbon, _, share) => {
          ribbon.lay({ x: (k) => lead * across(k), y: heightAt, to: share });
        }}
      />
      <Move
        pose={(t) => {
          const share = drawn(t);
          return { x: across(share), y: heightAt(share), z: 0.1, size: share > 0.01 ? 1 : 0 };
        }}
      >
        <Tinted size={[0.2, 0.2, 0.14]} round={0.1} tone={tone} />
      </Move>
    </group>
  );
}
