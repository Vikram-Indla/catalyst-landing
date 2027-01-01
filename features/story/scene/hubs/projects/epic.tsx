import { along } from "../../../logic/along";
import { during, span } from "../../../logic/easing";
import { finishedAt, work } from "../../../logic/hubs/projects";
import { kinds } from "../../../logic/kinds";
import { Chip } from "../../parts/chip";
import { Count } from "../../parts/count";
import { Fill } from "../../parts/fill";
import { Label } from "../../parts/label";
import { Move } from "../../parts/move";
import { Plate } from "../../parts/plate";
import { Slab } from "../../parts/slab";
import { Wire } from "../../parts/wire";
import { useSetting } from "../../kit/setting";
import type { HubSceneProps } from "../hub-stage";

type EpicProps = Pick<HubSceneProps<"projects">, "words">;

const shareDone = (t: number) => finishedAt(t) / work.length;

/** The big job itself: first alone, then over its stories, and at the end filled by the work below it. */
export function Epic({ words }: EpicProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Move
        pose={(t, seconds) => ({
          y: along(t, 0, [1.02, 2.1], [5.02, 0.75]) + Math.sin(seconds * 0.7) * 0.04,
          z: along(t, 0.6, [1.02, 0]),
          size: along(t, 1.35, [1.02, 1]) * Math.max(1 - span(t, 1.98, 2.16), span(t, 4.98, 5.2)),
          turn: along(t, -0.14, [1.02, 0]),
        })}
      >
        <Slab size={[3.5, 1.2, 0.5]} tone="purple" round={0.2} at={[0, -0.06, -0.33]} />
        <Plate
          wide={3.5}
          tall={1.2}
          title={words.name}
          note={words.epic}
          mark={kinds.epic}
          letters={0.2}
        />
        <group position={[0, -0.44, 0.08]}>
          <Slab size={[3.1, 0.1, 0.03]} tone="frame" />
          <Fill size={[3.1, 0.1, 0.05]} tone="green" share={shareDone} at={[0, 0, 0.01]} />
        </group>
        <Move pose={(t) => ({ y: -0.9, z: 0.1, size: 1 - span(t, 0.9, 1.04) })}>
          <Chip states={[{ text: words.due, tone: "warn" }]} size={0.15} />
        </Move>
      </Move>
      <Move pose={(t) => ({ y: 2.25, size: during(t, 5.05, 7) })}>
        <Plate wide={3.1} tall={0.62} title={words.goal} mark={kinds.goal} letters={0.16} />
      </Move>
      <Wire from={[0, 1.36]} to={[0, 1.94]} tone="green" drawn={(t) => span(t, 5.5, 5.62)} />
      <Move pose={(t) => ({ x: -0.62, y: -2.25, size: during(t, 5.1, 7) })}>
        <Count value={finishedAt} size={0.5} align="center" />
        <Label
          text={words.pieces}
          size={0.17}
          ink="soft"
          align={start}
          at={[lead * 0.36, -0.02, 0]}
        />
      </Move>
    </>
  );
}
