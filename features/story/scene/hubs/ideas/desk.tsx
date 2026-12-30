import { range } from "@/shared/functions/list/list";

import { span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { Badge } from "../../parts/badge";
import { Move } from "../../parts/move";

const askers = 22;

function Asker({ n }: { readonly n: number }) {
  const isOuter = n % 2 === 0;
  const [wide, tall] = isOuter ? [3.05, 2.35] : [2.35, 1.55];
  const angle = (n / askers) * Math.PI * 2;
  return (
    <Move
      pose={(t, seconds) => {
        const now = angle + seconds * 0.05 * (isOuter ? 1 : -1) + t * 0.5;
        const drawn = 1 - span(t, 0.66 + n * 0.008, 0.98 + n * 0.008);
        return {
          x: Math.cos(now) * wide * drawn,
          y: Math.sin(now) * tall * drawn,
          z: -0.1 + Math.sin(angle * 3) * 0.15,
          size: (isOuter ? 0.85 : 1.1) * drawn,
          tilt: Math.sin(seconds * 0.6 + n) * 0.12,
        };
      }}
    >
      <Badge mark={kinds.asked} size={0.42} />
    </Move>
  );
}

/** The same question, asked again and again around the one idea that would answer it. */
export function Desk() {
  return range(askers).map((n) => <Asker key={n} n={n} />);
}
