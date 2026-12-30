import { nth } from "@/shared/functions/list/list";

import { along } from "../../../logic/along";
import { arc, span } from "../../../logic/easing";
import { doneAt, tasks, week } from "../../../logic/hubs/tasks";
import type { Tone } from "../../kit/palette";
import { Glyph } from "../../parts/glyph";
import { Move, type Pose } from "../../parts/move";
import { Tinted } from "../../parts/tinted";
import { doneSpot, pileAt, weekAt } from "./places";

const busy = 1;

function sizeOf(isBusy: boolean, t: number): number {
  const isAway = isBusy ? 0 : span(t, 0.96, 1.1) - span(t, 2, 2.14);
  return 1 - isAway - span(t, 2.95, 3.1) + span(t, 5.02, 5.2);
}

function poseOf(n: number, t: number, seconds: number): Pose {
  const { before, after } = nth(tasks, n);
  const isBusy = before.person === busy;
  const [first, last, end] = [
    pileAt(before.person, before.row),
    pileAt(after.person, after.row),
    doneSpot(n),
  ];
  const day = isBusy ? nth(week, before.row) : before;
  const middle = isBusy ? weekAt(day.person, day.row) : first;
  const goes = 2.06 + before.row * 0.02;
  const isMoved = after.person !== before.person;
  return {
    x: along(t, first.x, [1.02, middle.x], [goes, last.x], [4.9, end.x]),
    y: along(t, first.y, [1.02, middle.y], [goes, last.y], [4.9, end.y]),
    z: 0.1 + arc(span(t, goes, goes + 0.42)) * (isMoved ? 0.9 : 0.1),
    size: sizeOf(isBusy, t),
    tilt: isBusy
      ? Math.sin(seconds * 0.9 + before.row * 0.5) * 0.012 * before.row * (t < 1 ? 1 : 0)
      : 0,
  };
}

function toneOf(n: number, t: number): Tone {
  const { before, isLate } = nth(tasks, n);
  if (t > 5) return n < doneAt(t) ? "green" : "sky";
  if (t > 1 && t < 2) return nth(week, before.row).person === 0 ? "red" : "sky";
  return isLate ? "red" : "sky";
}

/** One task: in someone's pile, in a day of the week, in its fair place, and done. */
export function Tile({ n }: { readonly n: number }) {
  return (
    <Move pose={(t, seconds) => poseOf(n, t, seconds)}>
      <Tinted size={[1.15, 0.36, 0.3]} round={0.12} tone={(t) => toneOf(n, t)} />
      <Move pose={(t) => ({ z: 0.17, size: t > 5 && n < doneAt(t) ? 1 : 0 })}>
        <Glyph icon="check-mark" size={0.24} ink="on-tone" />
      </Move>
    </Move>
  );
}
