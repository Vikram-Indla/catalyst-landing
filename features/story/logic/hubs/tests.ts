import { ramp } from "../easing";

/** The wall of checks: ten in a row. */
export const across = 10;

/** How many checks there are at first, and how many the team adds for what nobody tested. */
export const checks = { first: 96, added: 4 } as const;

/** The check that fails. */
export const failing = 47;

/** How many checks passed in each run. */
export const runs: readonly number[] = [71, 88, 95, 96];

/** How many checks cover each requirement; the last one has none. */
export const cover: readonly number[] = [30, 24, 20, 22, 0];

/** How many checks have passed: all but one at first, and every one at the end. */
export function passedAt(t: number): number {
  return t < 5 ? checks.first - 1 : checks.first + Math.round(ramp(t, 5.2, 5.5) * checks.added);
}
