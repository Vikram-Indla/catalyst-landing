import { nth } from "@/shared/functions/list/list";

import { along } from "../along";
import { ramp } from "../easing";
import type { kinds } from "../kinds";

type WorkKind = Extract<keyof typeof kinds, "task" | "subtask" | "bug">;

interface Work {
  readonly story: number;
  readonly row: number;
  readonly kind: WorkKind;
}

/** The eight pieces of work: the story each belongs to, its place under it, and what kind it is. */
export const work: readonly Work[] = [
  { story: 0, row: 0, kind: "task" },
  { story: 1, row: 0, kind: "task" },
  { story: 2, row: 0, kind: "task" },
  { story: 0, row: 1, kind: "task" },
  { story: 1, row: 1, kind: "task" },
  { story: 2, row: 1, kind: "bug" },
  { story: 0, row: 2, kind: "subtask" },
  { story: 2, row: 2, kind: "subtask" },
];

/** How many pieces the sprint takes; the rest wait in the backlog. */
export const inSprint = 5;

/** The average days a piece stays in each status. */
export const daysIn: readonly number[] = [1, 2, 6, 1];

const steps: readonly (readonly number[])[] = [[3.1, 3.32], [3.16, 3.42], [3.26], [], []];

/** The lane a piece of the sprint is in, with the way between two lanes: 0 in progress, 1 review, 2 done. */
export function laneAt(piece: number, t: number): number {
  return nth(steps, piece).reduce((lane, at) => lane + along(t, 0, [at, 1]), 0);
}

/** How many of the eight pieces are done by the last step. */
export function finishedAt(t: number): number {
  return Math.round(ramp(t, 5.12, 5.55) * work.length);
}
