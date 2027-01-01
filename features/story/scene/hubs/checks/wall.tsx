import { range } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { arc, during, lerp, span } from "../../../logic/easing";
import { across, checks, failing, passedAt } from "../../../logic/hubs/tests";
import { Chip } from "../../parts/chip";
import { Move, type Pose } from "../../parts/move";
import { Tally } from "../../parts/tally";
import { Tinted } from "../../parts/tinted";
import type { HubSceneProps } from "../hub-stage";

type WallProps = Pick<HubSceneProps<"tests">, "words">;

const all = checks.first + checks.added;

const hand: Required<Pick<Pose, "x" | "y">> = { x: -1.75, y: 2.75 };

function placeOf(n: number): Pose {
  return { x: ((n % across) - 4.5) * 0.56, y: (4.5 - Math.floor(n / across)) * 0.41 };
}

function poseOf(n: number, t: number, seconds: number): Pose {
  const { x = 0, y = 0 } = placeOf(n);
  const isAdded = n >= checks.first;
  const from = 5.18 + (n - checks.first) * 0.08;
  const isOut = n === failing && t < 5;
  const wave = Math.sin(seconds * 1.1 + x * 0.9 + y) * 0.05;
  const drop = isAdded ? span(t, from, from + 0.24) : 1;
  return {
    x: lerp(hand.x, x, drop),
    y: lerp(hand.y, y, drop),
    z: wave + (isOut ? 0.55 + Math.sin(seconds * 2.4) * 0.08 : 0) + arc(drop) * 1.6,
    size: isAdded ? drop : 1,
  };
}

/** Every check as one tile. The one that failed stands out, and the last four are missing until someone notices. */
export function Wall({ words }: WallProps) {
  return (
    <>
      <Move
        pose={(t) => ({
          y: -0.5,
          z: -arc(span(t, 0.96, 1.2)) * 1.5,
          size: Math.max(1 - span(t, 0.96, 1.14), span(t, 5, 5.2)),
          turn: along(t, -0.12, [1, 0]),
        })}
      >
        {range(all).map((n) => (
          <Move key={n} pose={(t, seconds) => poseOf(n, t, seconds)}>
            <Tinted
              size={[0.48, 0.33, 0.14]}
              round={0.08}
              tone={(t) => (n === failing && t < 5 ? "red" : "green")}
            />
          </Move>
        ))}
      </Move>
      <Move
        pose={(t) => ({
          x: along(t, -1.4, [4.5, 0]),
          y: 2.28,
          size: Math.max(during(t, -1, 0.92), during(t, 5.04, 7)),
        })}
      >
        <Tally value={passedAt} label={words.passed} />
      </Move>
      <Move pose={(t) => ({ x: 1.4, y: 2.28, size: during(t, -1, 0.92) })}>
        <Tally value={() => 1} label={words.failed} />
      </Move>
      <Move pose={(t) => ({ x: 1.6, y: 2.2, size: span(t, 5.5, 5.62) })}>
        <Chip states={[{ text: words.ready, tone: "good" }]} size={0.17} />
      </Move>
    </>
  );
}
