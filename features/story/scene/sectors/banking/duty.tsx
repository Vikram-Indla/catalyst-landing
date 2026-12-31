import { nth } from "@/shared/functions/list/list";

import { arc, lerp, span } from "../../../logic/easing";
import { doneAt, duties, dutyAt } from "../../../logic/sectors/banking";
import { useSetting } from "../../kit/setting";
import { Glyph } from "../../parts/glyph";
import { Move } from "../../parts/move";
import { Slab } from "../../parts/slab";
import { Tinted } from "../../parts/tinted";

/** One task: it leaves the pages of the rule for its department, and is done in the end. */
export function Duty({ n }: { readonly n: number }) {
  const { lead } = useSetting();
  const { department, row } = nth(duties, n);
  const place = dutyAt(department, row);
  const isDone = (t: number) => t > 5 && n < doneAt(t);
  return (
    <Move
      pose={(t) => {
        const flown = span(t, 1 + n * 0.012, 1.24 + n * 0.012);
        return {
          x: lerp(-1.7, place.x, flown),
          y: lerp(0.2, place.y, flown) - span(t, 4.9, 5) * 0.1,
          z: arc(flown) * 0.9,
          size: span(t, 1, 1.08) - span(t, 1.94, 2.08) + span(t, 5.02, 5.16),
        };
      }}
    >
      <Slab size={[1.52, 0.42, 0.12]} round={0.12} />
      <Tinted
        size={[0.24, 0.24, 0.05]}
        round={0.08}
        at={[-lead * 0.54, 0, 0.07]}
        tone={(t) => (isDone(t) ? "green" : "frame")}
      />
      <Move pose={(t) => ({ x: -0.54, z: 0.11, size: isDone(t) ? 1 : 0 })}>
        <Glyph icon="check-mark" size={0.16} ink="on-tone" />
      </Move>
      <Slab size={[0.78, 0.07, 0.02]} tone="mute" at={[lead * 0.18, 0, 0.07]} />
    </Move>
  );
}
