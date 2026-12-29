import { nth, range } from "@/shared/functions/list/list";

import { lerp, span } from "./easing";

interface Perspective {
  readonly weight: number;
  readonly scores: readonly [number, number, number];
  readonly mess: { readonly x: number; readonly y: number; readonly tilt: number };
  readonly place: { readonly x: number; readonly y: number };
}

/** The five perspectives, in the order of `perspectives` in the messages. The weights make 100. */
export const perspectives: readonly Perspective[] = [
  {
    weight: 25,
    scores: [72, 80, 84],
    mess: { x: -1.7, y: 0.5, tilt: 0.2 },
    place: { x: 2.4, y: 0.35 },
  },
  {
    weight: 25,
    scores: [60, 68, 76],
    mess: { x: 1.5, y: 0.75, tilt: -0.24 },
    place: { x: 2.4, y: -1.75 },
  },
  {
    weight: 20,
    scores: [55, 60, 70],
    mess: { x: 0.1, y: -0.65, tilt: 0.1 },
    place: { x: -2.4, y: -1.85 },
  },
  {
    weight: 20,
    scores: [65, 70, 80],
    mess: { x: -1.75, y: -1.9, tilt: -0.18 },
    place: { x: -2.4, y: -0.6 },
  },
  {
    weight: 10,
    scores: [70, 80, 80],
    mess: { x: 1.75, y: -1.75, tilt: 0.28 },
    place: { x: -2.4, y: 0.6 },
  },
];

/** How far perspective `n` has moved from the mess to its place. */
export function gatheredAt(n: number, t: number): number {
  return span(t, 7.3 + n * 0.04, 7.56 + n * 0.04);
}

/** How much of the ring is there. */
export function ringAt(t: number): number {
  return span(t, 7.42, 7.66);
}

/** The moments at which the quarters' snapshots are taken. */
export const snapshots = [8.14, 8.36, 8.54] as const;

/** The score of perspective `n` now: it fills to the first quarter, then moves on to the next two. */
export function scoreAt(n: number, t: number): number {
  const [first, second, third] = nth(perspectives, n).scores;
  const filled = first * span(t, 7.62 + n * 0.03, 7.86 + n * 0.03);
  const later = lerp(filled, second, span(t, 8.2, 8.34));
  return lerp(later, third, span(t, 8.4, 8.52));
}

/** The overall score: every perspective's score by its weight. */
export function overallAt(t: number): number {
  return perspectives.reduce((sum, { weight }, n) => sum + scoreAt(n, t) * weight, 0) / 100;
}

/** The overall score of one quarter. */
export function overallOf(quarter: number): number {
  return (
    perspectives.reduce((sum, { weight, scores }) => sum + nth(scores, quarter) * weight, 0) / 100
  );
}

/** How a score is banded: 0 low, 1 fair, 2 good. */
export function bandOf(score: number): 0 | 1 | 2 {
  if (score >= 75) return 2;
  return score >= 60 ? 1 : 0;
}

/** Where perspective `n` begins on the ring and how much of the ring it takes, in shares of the whole. */
export function sectorOf(n: number): { readonly from: number; readonly share: number } {
  const from = range(n).reduce((sum, before) => sum + nth(perspectives, before).weight, 0);
  return { from: from / 100, share: nth(perspectives, n).weight / 100 };
}
