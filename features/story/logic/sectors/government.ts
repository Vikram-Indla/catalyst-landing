import { along } from "../along";
import { ramp } from "../easing";

/** How far each of the five agencies is with its part, in percent: when it is first read, and months later. */
export const agencies = [
  { first: 72, last: 96 },
  { first: 64, last: 93 },
  { first: 38, last: 90 },
  { first: 81, last: 98 },
  { first: 58, last: 91 },
] as const;

/** The place of the agency that is behind. */
export const behind = 2;

/** The days it takes to make one report, month by month. */
export const reportDays: readonly number[] = [21, 12, 4, 1];

/** The members who say yes, in the order they do, and how many of them it takes. */
export const votes = { yes: [1, 4, 2], needed: 3 } as const;

/** How many members have said yes at a moment of the story. */
export function yesesAt(t: number): number {
  return votes.yes.filter((_, order) => t > yesAt(order)).length;
}

/** The moment of a yes, by its place in the order. */
export function yesAt(order: number): number {
  return 3.28 + order * 0.1;
}

/** The days the first report takes, as they pass. */
export function daysAt(t: number): number {
  return 15 + 6 * ramp(t, 0, 0.5);
}

/** The place of an agency's card: thrown about at first, then one row of a table. */
export function cardAt(n: number, t: number) {
  const [x = 0, y = 0, tilt = 0] = thrown[n] ?? [];
  return {
    x: along(t, x, [0.94, -2.05]),
    y: along(t, y, [0.94, rowAt(n)]),
    tilt: along(t, tilt, [0.94, 0]),
  };
}

/** The height of an agency's row. */
export function rowAt(n: number): number {
  return 1.75 - n * 0.88;
}

const thrown: readonly (readonly [x: number, y: number, tilt: number])[] = [
  [-1.75, 1.95, 0.1],
  [1.55, 2.05, -0.08],
  [0.1, 0.95, 0.05],
  [-1.8, -0.05, -0.12],
  [1.8, 0.05, 0.13],
];
