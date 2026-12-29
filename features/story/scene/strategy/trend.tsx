import { useMemo } from "react";
import type { Mesh } from "three";

import { flat, type Tone } from "../kit/palette";
import { Ribbon, through } from "../kit/ribbon";
import { useSetting } from "../kit/setting";
import { useAct } from "../kit/use-act";

interface TrendProps {
  readonly heights: readonly number[];
  readonly tone: (t: number) => Tone;
}

/** The small line of a card's recent values, in the colour of how the card stands. */
export function Trend({ heights, tone }: TrendProps) {
  const { lead } = useSetting();
  const line = useMemo(() => {
    const height = through(heights);
    return new Ribbon(40, 0.034).lay({
      x: (k) => lead * (0.12 + k * 0.74),
      y: (k) => (height(k) - 5) * 0.052,
    });
  }, [heights, lead]);
  const mesh = useAct<Mesh>((item, t) => {
    item.material = flat(tone(t));
  });
  return (
    <mesh
      ref={mesh}
      geometry={line.geometry}
      material={flat("mute")}
      position={[0, -0.24, 0.056]}
    />
  );
}
