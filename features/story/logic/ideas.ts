import { nth } from "@/shared/functions/list/list";

import { arc, lerp, span } from "./easing";

/** The eight ideas' scores, best first. */
export const scores = [92, 88, 81, 74, 66, 58, 31, 24] as const;

const arrived = [5, 2, 7, 0, 6, 3, 1, 4] as const;

/** Where the ideas' cards stand, left of the scores. */
export const ideaX = -2.1;

/** The place in which idea `n` came in, before anyone scored it. */
export function arrivedAt(n: number): number {
  return nth(arrived, n);
}

function sorted(n: number, t: number): number {
  return span(t, 2.42 + n * 0.012, 2.62 + n * 0.012);
}

/** The row idea `n` is in: first as it arrived, then by its score. */
export function ideaRow(n: number, t: number): number {
  return lerp(arrivedAt(n), n, sorted(n, t));
}

/** How far idea `n` stands out while the ideas change places: each its own depth, so two that pass never mix. */
export function ideaLift(n: number, t: number): number {
  return arc(sorted(n, t)) * n * 0.16;
}

/** The height of a row. */
export function rowY(row: number): number {
  return 1.05 - row * 0.62;
}

/** How long the bar of idea `n` has grown, 0 to 1. */
export function scoreGrown(n: number, t: number): number {
  const from = 2.12 + arrivedAt(n) * 0.018;
  return span(t, from, from + 0.12) * (1 - span(t, 2.84, 2.95));
}
