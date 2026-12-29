import { nth } from "@/shared/functions/list/list";

import { isTroubled, linkedAt, linkPoint, links, singledOutAt } from "../../logic/strategy";
import { useSetting } from "../kit/setting";
import { Line } from "../parts/line";

interface LinkProps {
  readonly n: number;
}

/** One line of the map. It draws itself from the card above to the card below, and turns red on the line in trouble. */
export function Link({ n }: LinkProps) {
  const { lead } = useSetting();
  const singled = nth(links, n).every(isTroubled) ? "red" : "dim";
  return (
    <Line
      thick={0.04}
      tone={(t) => (singledOutAt(t) > 0.5 ? singled : "sky")}
      drawn={(t) => linkedAt(n, t)}
      lay={(ribbon, _, drawn) => {
        ribbon.lay({
          x: (k) => linkPoint(n, k).x * lead,
          y: (k) => linkPoint(n, k).y,
          to: drawn,
        });
      }}
    />
  );
}
