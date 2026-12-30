import { ramp, span } from "../easing";

/** The first idea's votes by how much it matters: critical, important, nice to have. */
export const votes: readonly number[] = [21, 17, 8];

/** The votes the two repeats bring with them. */
export const joined: readonly number[] = [9, 6];

/** How often the question is asked in a day, month by month. */
export const asked: readonly number[] = [40, 41, 38, 14, 6];

/** Every other idea on the chart: its effort and its value, each from 0 to 1. */
export const others: readonly (readonly [effort: number, value: number])[] = [
  [0.74, 0.8],
  [0.88, 0.64],
  [0.16, 0.3],
  [0.36, 0.16],
  [0.66, 0.24],
  [0.84, 0.12],
  [0.4, 0.62],
];

/** The votes behind the idea: counted one by one, then with those of its repeats. */
export function votesAt(t: number): number {
  const own = votes.reduce((sum, count) => sum + count, 0) * ramp(t, 1.12, 1.56);
  return (
    own + joined.reduce((sum, count, n) => sum + count * span(t, 2.32 + n * 0.1, 2.46 + n * 0.1), 0)
  );
}

/** The stage the idea has reached, 0 to 3, with the way between two. */
export function stageAt(t: number): number {
  return [4.12, 4.26, 4.4].reduce((stage, at) => stage + span(t, at, at + 0.12), 0);
}
