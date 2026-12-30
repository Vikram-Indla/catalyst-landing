import { along } from "../../../logic/along";
import { span } from "../../../logic/easing";
import { kinds } from "../../../logic/kinds";
import { Chip } from "../../parts/chip";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import type { HubSceneProps } from "../hub-stage";

type AlarmProps = Pick<HubSceneProps<"incidents">, "words">;

/** The incident itself, on top of everything that happens to it, from critical to resolved. */
export function Alarm({ words }: AlarmProps) {
  const isOver = (t: number) => t > 4.5;
  return (
    <Move
      pose={(t, seconds) => {
        const beat = isOver(t) ? 0 : Math.max(0, Math.sin(seconds * 3.2)) ** 6 * 0.035;
        return {
          x: along(t, 0, [5.02, -1.75]),
          y: along(t, 1.75, [1.02, 2.25]),
          z: 0.35,
          size: (along(t, 1.2, [1.02, 1], [5.02, 0.72]) + beat) * (1 - span(t, 7, 7.1)),
        };
      }}
    >
      <Plate
        wide={4.3}
        tall={0.86}
        deep={0.16}
        title={words.name}
        mark={kinds.incident}
        letters={0.2}
      />
      <Chip
        states={[
          { text: words.critical, tone: "bad" },
          { text: words.resolved, tone: "good" },
        ]}
        now={(t) => (isOver(t) ? 1 : 0)}
        size={0.145}
        at={[0, -0.62, 0.1]}
      />
    </Move>
  );
}
