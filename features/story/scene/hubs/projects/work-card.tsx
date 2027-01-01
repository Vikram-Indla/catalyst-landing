import { nth } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { arc, span } from "../../../logic/easing";
import { inSprint, laneAt, work } from "../../../logic/hubs/projects";
import { kinds } from "../../../logic/kinds";
import { Move, type Pose } from "../../parts/move";
import { Plate } from "../../parts/plate";
import type { HubSceneProps } from "../hub-stage";

interface WorkCardProps extends Pick<HubSceneProps<"projects">, "words"> {
  readonly n: number;
}

function poseOf(n: number, t: number): Pose {
  const { story, row } = nth(work, n);
  const isIn = n < inSprint;
  const late = n * 0.03;
  const lane = isIn ? laneAt(n, t) : 0;
  const trayX = isIn ? -1.62 : 1.62;
  const trayY = 1.35 - (isIn ? n : n - inSprint) * 0.72;
  const [toTray, toBoard] = [2.04 + late, 3];
  return {
    x: along(t, (story - 1) * 2.25, [toTray, trayX], [toBoard, -2.25]) + lane * 2.25,
    y: along(t, 0.05 - row * 0.66, [toTray, trayY]),
    z: 0.12 + arc(span(t, toTray, toTray + 0.42)) * 0.7 + arc(lane % 1) * 0.5,
    size:
      span(t, 1.32 + late, 1.55 + late) *
      (1 - span(t, isIn ? 3.98 : 2.94, isIn ? 4.14 : 3.08)) *
      along(t, 0.96, [toTray, 1.06], [toBoard, 0.96]),
  };
}

/** One small piece of work: under its story, then in the sprint or the backlog, then across the board. */
export function WorkCard({ n, words }: WorkCardProps) {
  return (
    <Move pose={(t) => poseOf(n, t)}>
      <Plate
        wide={2.12}
        tall={0.54}
        title={nth(words.work, n)}
        note={nth(words.workBy, n)}
        mark={kinds[nth(work, n).kind]}
        letters={0.135}
      />
    </Move>
  );
}
