import { nth } from "@/shared/functions/list/list";

import { along } from "../along";
import { ramp } from "../easing";

/** The minutes each step was given, and the minutes it took. */
export const minutes = {
  planned: [15, 5, 15, 15, 10, 10],
  actual: [15, 5, 15, 31, 9, 9],
} as const;

/** The step that fails, and the minutes it had run by then. */
export const failure = { step: 3, after: 6 } as const;

/** The day of the release, the first and last frozen day, and how many days the month has. It begins on a Sunday. */
export const month = { tonight: 19, frozen: [26, 31], days: 31 } as const;

/** The minutes of some steps together. */
export function sumOf(steps: readonly number[]): number {
  return steps.reduce((sum, step) => sum + step, 0);
}

/** The minutes that had passed before a step. */
export function startOf(step: number, of: readonly number[]): number {
  return sumOf(of.slice(0, step));
}

/** The minutes a step has run at a moment of the story: the failed one is taken back before it runs again. */
export function ranAt(step: number, t: number): number {
  const whole = nth(minutes.actual, step);
  if (step < failure.step) return whole * ramp(t, 3.3 + step * 0.1, 3.4 + step * 0.1);
  if (step > failure.step)
    return whole * ramp(t, 5.02 + (step - 4) * 0.08, 5.1 + (step - 4) * 0.08);
  return along(t, 0, [4.02, failure.after], [4.46, 0]) + whole * ramp(t, 4.8, 5.02);
}

/** Whether the failed step is still failing. */
export function isFailing(t: number): boolean {
  return t > 4.16 && t < 4.72;
}
