import { along } from "../../../logic/along";
import { span } from "../../../logic/easing";
import { stageAt } from "../../../logic/hubs/ideas";
import { kinds } from "../../../logic/kinds";
import { Chip } from "../../parts/chip";
import { Move, type Pose } from "../../parts/move";
import { Plate } from "../../parts/plate";
import type { HubSceneProps } from "../hub-stage";
import { spotOf, stopAt } from "./places";

type IdeaProps = Pick<HubSceneProps<"ideas">, "words">;

const best = spotOf([0.25, 0.86]);

function poseOf(t: number, seconds: number): Pose {
  const path = stopAt(stageAt(t));
  return {
    x: along(t, 0, [1.02, -0.95], [2.02, 0], [3.02, best.x], [4.02, path * 0.72]),
    y:
      along(t, 0, [1.02, 1.95], [2.02, 0.75], [3.02, best.y], [4.02, 1.25], [5.02, 2.2]) +
      Math.sin(seconds * 0.8) * 0.03,
    z: 0.4,
    size: along(t, 1.12, [1.02, 1], [2.02, 1.15], [3.02, 0.54], [4.02, 0.6], [5.02, 1]),
  };
}

function homePose(t: number, seconds: number): Pose {
  const pose = poseOf(t, seconds);
  const back = span(t, 5.02, 5.4);
  return { ...pose, x: (pose.x ?? 0) * (1 - back) };
}

/** The idea itself, carried through the whole story from the front desk to the day it is delivered. */
export function Idea({ words }: IdeaProps) {
  return (
    <Move pose={homePose}>
      <Plate
        wide={4.5}
        tall={1}
        deep={0.16}
        title={words.idea}
        note={words.by}
        mark={kinds.idea}
        letters={0.21}
      />
      <Chip
        states={[{ text: words.delivered, tone: "good" }]}
        now={(t) => (t > 5.2 ? 0 : -1)}
        size={0.15}
        at={[0, -0.72, 0.1]}
      />
    </Move>
  );
}
